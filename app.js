/* ==========================================================
   KASHAF JUNAID — AI ENGINEER PORTFOLIO
   Vanilla JS, no external dependencies.
   ========================================================== */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     ICONS
  --------------------------------------------------------- */
  const ICONS = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0116 0v1"/>',
    chat: '<path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>',
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/>',
    agent: '<path d="M12 2a4 4 0 014 4v1a4 4 0 01-8 0V6a4 4 0 014-4z"/><path d="M6 21v-2a6 6 0 0112 0v2"/>',
    store: '<path d="M3 9l1-6h16l1 6"/><path d="M3 9a2 2 0 004 0 2 2 0 004 0 2 2 0 004 0 2 2 0 004 0"/><path d="M4 9v10a1 1 0 001 1h14a1 1 0 001-1V9"/><path d="M9 21v-6h6v6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    box: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
    workflow: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M10 6.5h5a3 3 0 013 3v4"/>',
    plug: '<path d="M9 2v6M15 2v6M6 8h12l-1 5a5 5 0 01-10 0L6 8z"/><path d="M12 17v5"/>',
    brain: '<path d="M9.5 3a3.5 3.5 0 00-3.5 3.5v.4A3 3 0 004 9.5a3 3 0 001 5.6 3.5 3.5 0 003.4 4.4h1.1V3H9.5z"/><path d="M14.5 3a3.5 3.5 0 013.5 3.5v.4A3 3 0 0120 9.5a3 3 0 01-1 5.6 3.5 3.5 0 01-3.4 4.4h-1.1V3h1z"/>',
    vector: '<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M7.6 7.2L16.4 4.8M6 8.2v6.8M18 8.2l-4.8 8.8"/>',
    route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.4 16.6L15.6 7.4"/><path d="M6 15.5V12a4 4 0 014-4h4"/>',
    code: '<path d="M8 3L4 12l4 9M16 3l4 9-4 9"/>',
    api: '<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 11v2M10 11v2M14 11v2M18 11v2"/>',
    layers: '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
    tool: '<path d="M14.7 6.3a4 4 0 11-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 015.4-5.4z"/>',
    git: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="12" r="2.5"/><path d="M6 8.5v7M8.3 13.3L15.7 12"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    puzzle: '<path d="M4 7a2 2 0 012-2h3a1 1 0 001-1 2 2 0 014 0 1 1 0 001 1h3a2 2 0 012 2v3a1 1 0 01-1 1 2 2 0 000 4 1 1 0 011 1v3a2 2 0 01-2 2h-3a1 1 0 01-1-1 2 2 0 00-4 0 1 1 0 01-1 1H6a2 2 0 01-2-2v-3a1 1 0 011-1 2 2 0 000-4 1 1 0 01-1-1V7z"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><circle cx="17.5" cy="9" r="2.6"/><path d="M15 13.2a5.5 5.5 0 016.5 5.4"/>',
    github: '<path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.54 2.87 8.38 6.84 9.74.5.1.68-.22.68-.5 0-.24-.01-.87-.01-1.71-2.78.63-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.11 2.91.85.09-.67.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05a9.24 9.24 0 015 0c1.9-1.33 2.74-1.05 2.74-1.05.56 1.42.21 2.47.1 2.73.65.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.5A10.26 10.26 0 0022 12.25C22 6.58 17.52 2 12 2z" fill="currentColor" stroke="none"/>',
    external: '<path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/>',
    cert: '<circle cx="12" cy="8" r="6"/><path d="M9 14l-2 7 5-3 5 3-2-7"/>'
  };
  function icon(name, cls) { return `<svg ${cls ? `class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`; }

  /* ---------------------------------------------------------
     PRELOADER
  --------------------------------------------------------- */
  window.addEventListener('load', () => {
    const pre = document.getElementById('preloader');
    setTimeout(() => pre.classList.add('hidden'), 500);
  });

  /* ---------------------------------------------------------
     CUSTOM CURSOR (desktop only)
  --------------------------------------------------------- */
  if (window.matchMedia('(min-width:1025px)').matches && !reduceMotion) {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
    });
    (function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();
    function bindHover() {
      document.querySelectorAll('a, button, .project-card, .solution-card').forEach((el) => {
        el.addEventListener('mouseenter', () => ring.classList.add('active'));
        el.addEventListener('mouseleave', () => ring.classList.remove('active'));
      });
    }
    window.__bindCursorHover = bindHover;
    bindHover();
  }

  /* ---------------------------------------------------------
     SCROLL PROGRESS + HEADER STATE + BACK TO TOP
  --------------------------------------------------------- */
  const progressBar = document.getElementById('scroll-progress');
  const header = document.getElementById('site-header');
  const backToTop = document.getElementById('back-to-top');
  function onScroll() {
    const h = document.documentElement;
    progressBar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    if (window.scrollY > 40) header.classList.add('scrolled'); else header.classList.remove('scrolled');
    if (window.scrollY > 600) backToTop.classList.add('show'); else backToTop.classList.remove('show');
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* ---------------------------------------------------------
     MOBILE NAV
  --------------------------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  navToggle.addEventListener('click', () => { navToggle.classList.toggle('open'); navLinks.classList.toggle('open'); });
  navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { navToggle.classList.remove('open'); navLinks.classList.remove('open'); }));

  /* ---------------------------------------------------------
     ACTIVE NAV INDICATOR
  --------------------------------------------------------- */
  const navAnchors = Array.from(document.querySelectorAll('[data-nav]'));
  const navPill = document.getElementById('nav-pill');
  const sections = navAnchors.map((a) => document.querySelector(a.getAttribute('href')));
  function movePill(link) { if (!link || window.innerWidth <= 900) return; navPill.style.left = link.offsetLeft + 'px'; navPill.style.width = link.offsetWidth + 'px'; }
  function setActive(link) { navAnchors.forEach((a) => a.classList.remove('active')); if (link) { link.classList.add('active'); movePill(link); } }
  setActive(navAnchors[0]);
  function spy() {
    let current = sections[0];
    const y = window.scrollY + window.innerHeight * 0.35;
    sections.forEach((sec) => { if (sec && sec.offsetTop <= y) current = sec; });
    const idx = sections.indexOf(current);
    if (idx > -1) setActive(navAnchors[idx]);
  }
  document.addEventListener('scroll', spy, { passive: true });
  window.addEventListener('resize', () => setActive(document.querySelector('.nav-links a.active')));

  /* ---------------------------------------------------------
     SCROLL REVEAL
  --------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('in-view'); revealObserver.unobserve(entry.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  function observeReveals(root = document) { root.querySelectorAll('.reveal:not(.in-view)').forEach((el) => revealObserver.observe(el)); }

  /* ---------------------------------------------------------
     COUNTERS
  --------------------------------------------------------- */
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10);
      if (!target) return;
      const suffixEl = el.querySelector('span');
      const suffix = suffixEl ? suffixEl.outerHTML : '';
      const duration = 1200;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.innerHTML = Math.round(eased * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach((el) => counterObserver.observe(el));

  /* ---------------------------------------------------------
     HERO — AI ARCHITECTURE FLOW
  --------------------------------------------------------- */
  const archSteps = [
    { icon: 'user', name: 'Customer', sub: 'Enters a query or request' },
    { icon: 'chat', name: 'AI Shopping Assistant', sub: 'Interprets intent conversationally' },
    { icon: 'db', name: 'RAG / Knowledge Base', sub: 'Retrieves relevant context' },
    { icon: 'agent', name: 'AI Agent', sub: 'Reasons and takes action' },
    { icon: 'store', name: 'Product Database', sub: 'Queries store inventory' },
    { icon: 'target', name: 'Personalized Recommendation', sub: 'Returned to the customer', highlight: true }
  ];
  const archFlow = document.getElementById('arch-flow');
  archSteps.forEach((s, i) => {
    if (i > 0) {
      const conn = document.createElement('div');
      conn.className = 'arch-connector';
      conn.innerHTML = '<svg viewBox="0 0 14 18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 1v14M2 11l5 5 5-5"/></svg>';
      archFlow.appendChild(conn);
    }
    const node = document.createElement('div');
    node.className = 'arch-node' + (s.highlight ? ' highlight' : '');
    node.innerHTML = `<span class="ic">${icon(s.icon)}</span><span class="tx"><span class="name">${s.name}</span><span class="sub">${s.sub}</span></span>`;
    archFlow.appendChild(node);
  });

  /* ---------------------------------------------------------
     ABOUT — IDENTITY CARD
  --------------------------------------------------------- */
  const identities = [
    { icon: 'brain', label: 'AI Engineer' },
    { icon: 'vector', label: 'RAG Developer' },
    { icon: 'agent', label: 'AI Agent Developer' },
    { icon: 'code', label: 'LLM Application Developer' },
    { icon: 'store', label: 'E-commerce AI Specialist' }
  ];
  const identityCard = document.getElementById('identity-card');
  identityCard.innerHTML = identities.map((id) => `<div class="role"><span class="ic">${icon(id.icon)}</span><span class="label">${id.label}</span></div>`).join('');

  /* ---------------------------------------------------------
     SOLUTIONS
  --------------------------------------------------------- */
  const solutions = [
    { icon: 'chat', title: 'AI Customer Support', desc: 'Automate repetitive customer questions and FAQs with intelligent AI assistants.' },
    { icon: 'store', title: 'AI Shopping Assistants', desc: 'Help customers discover products through conversational interactions.' },
    { icon: 'search', title: 'Product Discovery', desc: 'Use AI and semantic search to help shoppers find relevant products faster.' },
    { icon: 'target', title: 'Product Recommendations', desc: 'Build intelligent recommendation experiences based on customer needs and product data.' },
    { icon: 'workflow', title: 'Workflow Automation', desc: 'Automate repetitive customer-facing workflows using AI agents.' },
    { icon: 'plug', title: 'AI Integration', desc: 'Integrate AI capabilities into existing e-commerce websites and business systems.' }
  ];
  const solutionsGrid = document.getElementById('solutions-grid');
  solutions.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = `solution-card reveal reveal-delay-${(i % 4) + 1}`;
    card.innerHTML = `<div class="solution-icon">${icon(s.icon)}</div><h3>${s.title}</h3><p>${s.desc}</p>`;
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    solutionsGrid.appendChild(card);
  });

  /* ---------------------------------------------------------
     TECH STACK
  --------------------------------------------------------- */
  const stack = [
    { name: 'AI & LLM', icon: 'brain', items: ['OpenAI APIs', 'LLMs', 'Prompt Engineering', 'AI Applications'] },
    { name: 'RAG', icon: 'vector', items: ['Retrieval-Augmented Generation', 'Embeddings', 'Vector Databases', 'Semantic Search', 'Document Retrieval', 'Context Injection'] },
    { name: 'AI Agents', icon: 'agent', items: ['LangChain', 'LangGraph', 'Tool Calling', 'Multi-Step Agents', 'Agent Workflows', 'Conditional Routing'] },
    { name: 'Backend', icon: 'api', items: ['Python', 'FastAPI', 'REST APIs'] },
    { name: 'Databases', icon: 'db', items: ['ChromaDB', 'SQLite', 'MySQL', 'Firebase'] },
    { name: 'Frontend', icon: 'layers', items: ['React', 'Next.js', 'HTML', 'CSS', 'JavaScript'] },
    { name: 'Deployment / Tools', icon: 'git', items: ['Git', 'GitHub', 'Streamlit', 'Docker'] }
  ];
  const stackGrid = document.getElementById('stack-grid');
  stack.forEach((cat, i) => {
    const card = document.createElement('div');
    card.className = `stack-card reveal reveal-delay-${(i % 4) + 1}`;
    card.innerHTML = `
      <div class="cat-head"><span class="cat-icon">${icon(cat.icon)}</span><h4>${cat.name}</h4></div>
      <div class="badge-row">${cat.items.map((t) => `<span class="tech-badge">${t}</span>`).join('')}</div>
    `;
    stackGrid.appendChild(card);
  });

  /* ---------------------------------------------------------
     PROJECTS
  --------------------------------------------------------- */
  const projects = [
    {
      visual: 'pv-1', visualIcon: 'store', image: 'images/ecommerce.png',
      cat: 'ecommerce', tags: ['ecommerce', 'rag'], catLabel: 'E-commerce AI / RAG', title: 'AI-Powered E-commerce Assistant', 
      desc: 'An AI-powered e-commerce experience that uses RAG to understand product information and help customers discover relevant products through natural language.',
      features: ['RAG pipeline', 'Product knowledge retrieval', 'AI customer assistant', 'Product discovery', 'Semantic search', 'E-commerce integration'],
      tech: 'Python · RAG · LangChain · LLM APIs · Vector Database · React',
      github: 'https://github.com/Kashaf-Junaid/Ember-and-Luxe', demo: 'https://ember-and-luxe.onrender.com/'
    },
    {
      cat: 'rag', tags: ['rag', 'llm'], catLabel: 'Document Intelligence / RAG', title: 'DocVault AI', visual: 'pv-2', visualIcon: 'db',
      desc: 'A local document indexing pipeline that lets users interact with their documents using natural language instead of manually searching through large amounts of information.',
      features: ['Document ingestion', 'Text chunking', 'HuggingFace embeddings', 'Vector search', 'Retrieval', 'AI-generated answers'],
      tech: 'Python · LangChain · RAG · ChromaDB · HuggingFace Embeddings',
      github: '#', demo: '#'
    },
    {
      cat: 'rag', tags: ['rag', 'agents'], catLabel: 'Legal AI / RAG', title: 'Law AI', visual: 'pv-3', visualIcon: 'search',
      desc: 'A RAG-powered legal information assistant designed to retrieve relevant information from Pakistani legal documents and provide context-aware answers.',
      features: ['Legal document ingestion', 'RAG architecture', 'Semantic retrieval', 'Context-aware responses', 'Tool calling', 'AI agent workflow'],
      tech: 'Python · LangChain · ChromaDB · FastAPI · LLM APIs',
      github: '#', demo: '#'
    },
    {
      cat: 'llm', tags: ['llm', 'rag'], catLabel: 'AI + Mobile', title: 'RAG-Powered Azkar App', visual: 'pv-4', visualIcon: 'chat',
      desc: 'An AI-powered Islamic application integrating RAG to provide intelligent access to relevant knowledge while combining it with daily Azkar and habit-building features.',
      features: ['RAG integration', 'AI assistant', 'Daily Azkar', 'Habit tracker', 'Personalized interaction'],
      tech: 'Flutter · Python · RAG · LLM APIs',
      github: '#', demo: '#'
    },
    {
      cat: 'agents', tags: ['agents', 'llm'], catLabel: 'AI Agents / LangGraph', title: 'Multi-Step AI Routine Planner', visual: 'pv-5', visualIcon: 'route',
      desc: 'A multi-step AI agent that transforms user goals and preferences into structured daily routines through an intelligent agent workflow.',
      features: ['Multi-step reasoning workflow', 'LangGraph', 'AI agent', 'Conditional routing', 'Tool calling', 'Structured output'],
      tech: 'Python · LangGraph · LangChain · LLM APIs',
      github: '#', demo: '#'
    }
  ];

  const projectsList = document.getElementById('projects-list');
  function renderProjects(filter) {
    projectsList.innerHTML = '';
    const list = filter === 'all' ? projects : projects.filter((p) => p.tags.includes(filter));
    list.forEach((p, i) => {
      const card = document.createElement('div');
      card.className = `project-card reveal reveal-delay-${(i % 4) + 1}`;
      card.innerHTML = `
        <div class="project-visual ${p.visual}">${p.image ? `<img src="${p.image}" alt="${p.title} screenshot" loading="lazy">` : icon(p.visualIcon, 'mono-icon')}</div>
        <div class="project-content">
          <span class="cat">${p.catLabel}</span>
          <h3>${p.title}</h3>
          <p class="desc">${p.desc}</p>
          <div class="feature-list">${p.features.map((f) => `<span>${f}</span>`).join('')}</div>
          <div class="tech-line"><b>Tech:</b> ${p.tech}</div>
          <div class="project-actions">
            <a class="icon-btn primary" href="${p.demo}" target="_blank" rel="noopener">${icon('external')} Live Demo</a>
            <a class="icon-btn" href="${p.github}" target="_blank" rel="noopener">${icon('github')} GitHub</a>
          </div>
        </div>
      `;
      projectsList.appendChild(card);
    });
    observeReveals(projectsList);
    if (window.__bindCursorHover) window.__bindCursorHover();
  }
  renderProjects('all');
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.getAttribute('data-filter'));
    });
  });

  /* ---------------------------------------------------------
     PROCESS
  --------------------------------------------------------- */
  const processSteps = [
    { title: 'Understand', desc: 'Identify the business problem and workflow.' },
    { title: 'Design', desc: 'Determine where AI can create measurable value.' },
    { title: 'Build', desc: 'Develop the RAG system, AI agent, assistant, or automation workflow.' },
    { title: 'Integrate', desc: 'Connect the AI system with existing applications, databases, APIs, or e-commerce infrastructure.' },
    { title: 'Improve', desc: 'Evaluate responses, optimize retrieval, improve prompts, and refine the system.' }
  ];
  const processRow = document.getElementById('process-row');
  processSteps.forEach((s, i) => {
    const step = document.createElement('div');
    step.className = `process-step reveal reveal-delay-${(i % 4) + 1}`;
    step.innerHTML = `<span class="pnum">0${i + 1}</span><h4>${s.title}</h4><p>${s.desc}</p>`;
    processRow.appendChild(step);
  });

  /* ---------------------------------------------------------
     WHY WORK WITH ME
  --------------------------------------------------------- */
  const whyItems = [
    { icon: 'target', title: 'Business-First Thinking', desc: 'Every AI system should solve a real problem.' },
    { icon: 'tool', title: 'Practical Engineering', desc: 'Build usable systems instead of demos that only work in notebooks.' },
    { icon: 'puzzle', title: 'Modern AI Architecture', desc: 'RAG, agents, LLMs, APIs, vector databases, and automation.' },
    { icon: 'users', title: 'User-Centered AI', desc: "AI should make the customer's experience easier, faster, and more useful." }
  ];
  const whyGrid = document.getElementById('why-grid');
  whyItems.forEach((w, i) => {
    const card = document.createElement('div');
    card.className = `why-card reveal reveal-delay-${(i % 4) + 1}`;
    card.innerHTML = `<div class="why-icon">${icon(w.icon)}</div><h4>${w.title}</h4><p>${w.desc}</p>`;
    whyGrid.appendChild(card);
  });

  /* ---------------------------------------------------------
     EXPERIENCE
  --------------------------------------------------------- */
  const timelineData = [
    { role: 'AI Engineer / AI Developer', desc: 'Building RAG applications, AI agents, LLM-powered systems, and intelligent automation workflows.', tags: ['RAG', 'AI Agents', 'LangChain'] },
    { role: 'Freelance Software Developer', desc: 'Building web applications, mobile applications, APIs, and digital solutions.', tags: ['Web', 'Mobile', 'APIs'] }
  ];
  const timeline = document.getElementById('timeline');
  timelineData.forEach((t, i) => {
    const item = document.createElement('div');
    item.className = `tl-item reveal reveal-delay-${(i % 4) + 1}`;
    item.innerHTML = `
      <div class="tl-dot"><span class="inner"></span></div>
      <div class="tl-card">
        <h3>${t.role}</h3>
        <p>${t.desc}</p>
        <div class="tl-tags">${t.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
      </div>
    `;
    timeline.appendChild(item);
  });

  /* ---------------------------------------------------------
     CERTIFICATIONS
  --------------------------------------------------------- */
  const certs = [
    { issuer: 'Coursera', title: 'AI Engineering Learning', desc: 'Coursework covering LLM applications, RAG systems, and applied AI agent design.' },
    { issuer: 'Coursera', title: 'Digital Marketing', desc: 'Foundations of SEO, paid media, and brand strategy.' },
    { issuer: 'Coursera', title: 'Flutter Development', desc: 'State management, widgets, and cross-platform app architecture.' }
  ];
  const certGrid = document.getElementById('cert-grid');
  certs.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = `cert-card reveal reveal-delay-${(i % 4) + 1}`;
    card.innerHTML = `
      <div class="cert-top"><span class="cert-badge">${icon('cert')}</span><span class="cert-issuer">${c.issuer}</span></div>
      <h3>${c.title}</h3><p>${c.desc}</p>
    `;
    certGrid.appendChild(card);
  });

  /* ---------------------------------------------------------
     OBSERVE ALL REVEALS (static + injected)
  --------------------------------------------------------- */
  observeReveals(document);

  /* ---------------------------------------------------------
     CONTACT FORM
  --------------------------------------------------------- */
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    formStatus.textContent = `Thanks, ${data.get('name')}! This is a demo form — connect it to your email or a form service to receive messages.`;
    form.reset();
  });

  /* ---------------------------------------------------------
     RESUME BUTTONS
  --------------------------------------------------------- */
  ['resume-btn', 'footer-resume'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', (e) => { e.preventDefault(); alert('Add your resume PDF and link it here — e.g. href="/resume.pdf" download.'); });
  });

  /* ---------------------------------------------------------
     FOOTER YEAR
  --------------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     SUBTLE AI NODE NETWORK (hero background)
  --------------------------------------------------------- */
  const canvas = document.getElementById('node-canvas');
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    let w, h, particles;
    const COUNT = window.innerWidth < 768 ? 26 : 46;
    const LINK_DIST = 120;
    function resize() { const hero = document.getElementById('hero'); w = canvas.width = hero.offsetWidth; h = canvas.height = hero.offsetHeight; }
    function makeParticles() {
      particles = Array.from({ length: COUNT }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.5
      }));
    }
    resize(); makeParticles();
    window.addEventListener('resize', () => { resize(); makeParticles(); });
    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK_DIST) {
            ctx.strokeStyle = `rgba(77,168,255,${0.12 * (1 - dist / LINK_DIST)})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      particles.forEach((p) => { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = 'rgba(220,238,255,0.45)'; ctx.fill(); });
      requestAnimationFrame(draw);
    }
    draw();
  }

})();
