/* ═══════════════════════════════════════════════════════════
   UNIFIED SPA JAVASCRIPT MASTER APPLICATION ENGINE
   Preserves 100% of the mathematical algorithms, physics,
   Three.js 3D WebGL scenes, animations, and transitions from
   index.html, projects.html, capabilities.html, & profile.html.
   ═══════════════════════════════════════════════════════════ */

// Register all GSAP Plugins globally
if (typeof gsap !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, Flip);
}

/* ═══════════════════════════════════════════════════════════
   1. UNIFIED CURSOR ENGINE & MULTI-VIEW CURSOR TRACKING
   ═══════════════════════════════════════════════════════════ */
const homeCursor = document.querySelector(".cursor");
const homeCursorLabel = homeCursor ? homeCursor.querySelector("span") : null;
const projectsCursor = document.getElementById("cursor");
const profileCursorDot = document.getElementById("cursorDot");
const profileCursorRing = document.getElementById("cursorRing");

let mx = window.innerWidth / 2;
let my = window.innerHeight / 2;
let cx = mx;
let cy = my;

// GSAP quickTo for Projects Cursor
const prjCursorX = (projectsCursor && typeof gsap !== "undefined") ? gsap.quickTo(projectsCursor, "x", { duration: 0.12, ease: "power2.out" }) : null;
const prjCursorY = (projectsCursor && typeof gsap !== "undefined") ? gsap.quickTo(projectsCursor, "y", { duration: 0.12, ease: "power2.out" }) : null;

// GSAP quickTo for Profile Dual Cursors
const dotToX = (profileCursorDot && typeof gsap !== "undefined") ? gsap.quickTo(profileCursorDot, "x", { duration: 0.1, ease: "power2.out" }) : null;
const dotToY = (profileCursorDot && typeof gsap !== "undefined") ? gsap.quickTo(profileCursorDot, "y", { duration: 0.1, ease: "power2.out" }) : null;
const ringToX = (profileCursorRing && typeof gsap !== "undefined") ? gsap.quickTo(profileCursorRing, "x", { duration: 0.25, ease: "power2.out" }) : null;
const ringToY = (profileCursorRing && typeof gsap !== "undefined") ? gsap.quickTo(profileCursorRing, "y", { duration: 0.25, ease: "power2.out" }) : null;

window.addEventListener("pointermove", (e) => {
  mx = e.clientX;
  my = e.clientY;

  // Projects / Capabilities cursor
  if (prjCursorX && prjCursorY) {
    prjCursorX(mx - 5);
    prjCursorY(my - 5);
  }

  // Profile dual cursor
  if (dotToX && dotToY && ringToX && ringToY) {
    dotToX(mx - 4);
    dotToY(my - 4);
    ringToX(mx - 22);
    ringToY(my - 22);
  }
}, { passive: true });

// Home Cursor Smooth LERP Loop (0.22 factor)
(function renderHomeCursor() {
  cx += (mx - cx) * 0.22;
  cy += (my - cy) * 0.22;
  if (homeCursor) {
    homeCursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
  }
  requestAnimationFrame(renderHomeCursor);
})();

// Cursor Hover States
function initCursorHoverEvents() {
  const hoverSelector = "[data-cursor], a, button, .tab-item, .skill-btn, .magnetic-tag, .cs-link-btn, .back-btn, .glass-card, .main-heading, .magnetic-badge, .split-panel";
  document.querySelectorAll(hoverSelector).forEach((el) => {
    el.addEventListener("pointerenter", () => {
      // Home cursor
      if (homeCursor) {
        homeCursor.classList.add("is-hover");
        if (homeCursorLabel) homeCursorLabel.textContent = el.dataset.cursor || "View";
      }
      // Projects / Capabilities cursor
      if (projectsCursor) {
        projectsCursor.classList.add("is-hover");
      }
      // Profile cursor
      if (profileCursorRing && typeof gsap !== "undefined") {
        gsap.to(profileCursorRing, { scale: 1.4, duration: 0.3 });
      }
    });

    el.addEventListener("pointerleave", () => {
      if (homeCursor) {
        homeCursor.classList.remove("is-hover");
      }
      if (projectsCursor) {
        projectsCursor.classList.remove("is-hover");
      }
      if (profileCursorRing && typeof gsap !== "undefined") {
        gsap.to(profileCursorRing, { scale: 1.0, duration: 0.3 });
      }
    });
  });
}
initCursorHoverEvents();

/* ═══════════════════════════════════════════════════════════
   2. MAGNETIC BUTTONS WITH CURSOR-FOLLOW FILL (LERP ENGINE)
   Pull coefficient: 0.28
   ═══════════════════════════════════════════════════════════ */
const buttonSelector = ".project-link, .menu-pill, .brand, .magnetic, .domain-pill, .footer-links a, .footer-bottom-links a, .pill-nav a, .tab-item, .skill-btn, .magnetic-tag, .cs-link-btn, .back-btn";

document.querySelectorAll(buttonSelector).forEach(btn => {
  // Wrap raw text nodes in span tags for layering
  Array.from(btn.childNodes).forEach(node => {
    if (node.nodeType === Node.TEXT_NODE && node.nodeValue.trim() !== "") {
      const span = document.createElement("span");
      span.textContent = node.nodeValue;
      btn.replaceChild(span, node);
    }
  });

  // Create hover fill circle dynamically
  let fill = btn.querySelector(".hover-fill");
  if (!fill) {
    fill = document.createElement("span");
    fill.className = "hover-fill";
    btn.appendChild(fill);
  }

  // State variables
  let state = {
    isHovered: false,
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    targetFillX: 0,
    targetFillY: 0,
    currentFillX: 0,
    currentFillY: 0
  };

  let rafId = null;

  function update() {
    const lerpFactor = 0.12;
    state.currentX += (state.targetX - state.currentX) * lerpFactor;
    state.currentY += (state.targetY - state.currentY) * lerpFactor;
    
    state.currentFillX += (state.targetFillX - state.currentFillX) * lerpFactor;
    state.currentFillY += (state.targetFillY - state.currentFillY) * lerpFactor;

    btn.style.transform = `translate3d(${state.currentX.toFixed(2)}px, ${state.currentY.toFixed(2)}px, 0)`;
    fill.style.left = `${state.currentFillX.toFixed(2)}px`;
    fill.style.top = `${state.currentFillY.toFixed(2)}px`;

    const distBtn = Math.hypot(state.targetX - state.currentX, state.targetY - state.currentY);
    const distFill = Math.hypot(state.targetFillX - state.currentFillX, state.targetFillY - state.currentFillY);

    if (state.isHovered || distBtn > 0.05 || distFill > 0.05) {
      rafId = requestAnimationFrame(update);
    } else {
      btn.style.transform = "";
      rafId = null;
    }
  }

  let rect = null;

  btn.addEventListener("pointerenter", e => {
    state.isHovered = true;
    const prevTransform = btn.style.transform;
    btn.style.transform = "none";
    rect = btn.getBoundingClientRect();
    btn.style.transform = prevTransform;
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    state.currentFillX = state.targetFillX = x;
    state.currentFillY = state.targetFillY = y;
    fill.style.left = `${x}px`;
    fill.style.top = `${y}px`;

    btn.style.setProperty("--x", `${x}px`);
    btn.style.setProperty("--y", `${y}px`);

    if (!rafId) {
      rafId = requestAnimationFrame(update);
    }
  });

  btn.addEventListener("pointermove", e => {
    if (!rect) {
      const prevTransform = btn.style.transform;
      btn.style.transform = "none";
      rect = btn.getBoundingClientRect();
      btn.style.transform = prevTransform;
    }
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    state.targetFillX = x;
    state.targetFillY = y;

    btn.style.setProperty("--x", `${x}px`);
    btn.style.setProperty("--y", `${y}px`);

    // Pull strength (magnetic movement): 0.28 coefficient
    state.targetX = (x - rect.width / 2) * 0.28;
    state.targetY = (y - rect.height / 2) * 0.28;
  });

  btn.addEventListener("pointerleave", () => {
    state.isHovered = false;
    state.targetX = 0;
    state.targetY = 0;
    rect = null;
  });
});

// Radial Hover Fill Coordinates on Interactive Elements
document.querySelectorAll('.menu-pill, .domain-pill, .footer-links a, .footer-bottom-links a, .pill-nav a, .glass-card, .skill-btn, .split-panel, .magnetic-tag').forEach(el => {
  el.addEventListener('pointermove', e => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--y', `${e.clientY - rect.top}px`);
  });
});

/* ─── Scroll Reveals (IntersectionObserver) ─── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("is-visible");
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

/* ─── Home Hero Video Parallax ─── */
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  const heroVideo = document.querySelector("#view-home .hero video");
  if (heroVideo) {
    heroVideo.style.transform = `scale(${Math.max(1, 1.04 - y / 8000)}) translateY(${y * 0.06}px)`;
  }
}, { passive: true });


/* ═══════════════════════════════════════════════════════════
   3. HOME OPENING PRELOADER ENGINE (index.html lines 821-1040)
   4800ms duration with mathematical coordinate interpolation
   ═══════════════════════════════════════════════════════════ */
/* ─── Preloader Animation Engine ─── */
    const preloader = document.getElementById("preloader");
    const contentMask = document.getElementById("content-mask");
    const maskRect = document.getElementById("mask-rect");

    // Build grid boxes
    const gridTop = document.getElementById("grid-top");
    const gridBottom = document.getElementById("grid-bottom");

    function buildGridBoxes(container, startNum, count) {
      if (!container) return;
      container.innerHTML = "";
      for (let i = 0; i < count; i++) {
        const box = document.createElement("div");
        box.className = "grid-box";
        box.dataset.boxNum = startNum + i;
        box.innerHTML = `
          <span class="corner tl"></span><span class="corner tr"></span>
          <span class="corner bl"></span><span class="corner br"></span>
          <span class="box-num">${startNum + i}</span>`;
        container.appendChild(box);
      }
    }

    buildGridBoxes(gridTop, 1, 12);
    buildGridBoxes(gridBottom, 13, 12);

    /* ─── Update time text ─── */
    const ptTime = document.getElementById("pt-time");
    function updateTime() {
      if (!ptTime) return;
      const now = new Date();
      ptTime.textContent = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    }
    updateTime();
    setInterval(updateTime, 1000);

    /* ─── Easing: Power3.easeInOut ─── */
    function easeInOut(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    /* ─── Get grid box position ─── */
    function getBoxRect(num) {
      const box = document.querySelector(`[data-box-num="${num}"]`);
      if (!box) return { x: 0, y: 0, w: 0, h: 0 };
      const r = box.getBoundingClientRect();
      return { x: r.left, y: r.top, w: r.width, h: r.height };
    }

    function getElementPos(el, boxNum, corner, colOffset = 0, rowOffset = 0) {
      const rect = getBoxRect(boxNum);
      let x = rect.x;
      let y = rect.y;
      if (corner === 'tr') x += rect.w;
      if (corner === 'bl') y += rect.h;
      if (corner === 'br') { x += rect.w; y += rect.h; }

      const w = el.offsetWidth || 0;
      const h = el.offsetHeight || 0;

      if (corner === 'tr' || corner === 'br') x -= w;
      if (corner === 'bl' || corner === 'br') y -= h;

      const colW = rect.w + 24; // gap is 2.4rem
      const rowH = rect.h + 24;

      x += colOffset * colW;
      y += rowOffset * rowH;

      return { x, y };
    }

    const elements = [
      {
        el: document.getElementById("pt-i"),
        start: { box: 4, corner: "tr", col: 0.6, row: 0 },
        end: { box: 3, corner: "tr", col: 0, row: 0 }
      },
      {
        el: document.getElementById("pt-make"),
        start: { box: 8, corner: "tl", col: 1.5, row: 0 },
        end: { box: 8, corner: "tl", col: 0, row: 0 }
      },
      {
        el: document.getElementById("pt-systems"),
        start: { box: 21, corner: "tl", col: -1.5, row: 0 },
        end: { box: 21, corner: "tl", col: 0, row: 0 }
      },
      {
        el: document.getElementById("pt-zero"),
        start: { box: 12, corner: "tl", col: 0.8, row: 0 },
        end: { box: 12, corner: "tl", col: 0, row: 0 }
      },
      {
        el: document.getElementById("pt-loc"),
        start: { box: 17, corner: "tr", col: -1.2, row: 0 },
        end: { box: 17, corner: "tr", col: 0, row: 0 }
      },
      {
        el: document.getElementById("pt-role"),
        start: { box: 11, corner: "bl", col: 2.0, row: 0 },
        end: { box: 11, corner: "bl", col: 0, row: 0 }
      },
      {
        el: document.getElementById("pt-time"),
        start: { box: 12, corner: "br", col: 1.5, row: 0 },
        end: { box: 12, corner: "br", col: 0, row: 0 }
      }
    ];

    let startTime = null;
    const duration = 4800; // total duration

    function animate(now) {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const yStart = 0.11085 * vh;
      const hMiddle = 0.7783 * vh;

      let rectX = vw / 2;
      let rectY = yStart;
      let rectW = 0;
      let rectH = hMiddle;
      let rectRx = 0;

      let progress = elapsed / duration;
      if (progress > 1) progress = 1;

      let textProgress = 0;

      const scrollY = window.scrollY || 0;

      if (elapsed <= 200) {
        rectX = vw / 2;
        rectY = yStart + scrollY;
        rectW = 0;
        rectH = hMiddle;
        rectRx = 0;
        textProgress = 0;
      } else if (elapsed <= 1200) {
        const p = (elapsed - 200) / 1000;
        const eased = easeInOut(p);
        rectW = eased * (vw / 3);
        rectX = (vw - rectW) / 2;
        rectY = yStart + scrollY;
        rectH = hMiddle;
        rectRx = eased * 15;
        textProgress = eased;
      } else if (elapsed <= 3000) {
        rectW = vw / 3;
        rectX = (vw - rectW) / 2;
        rectY = yStart + scrollY;
        rectH = hMiddle;
        rectRx = 15;
        textProgress = 1;
      } else {
        const p = Math.min(1, (elapsed - 3000) / 1800);
        const eased = easeInOut(p);
        const startW = vw / 3;
        rectW = startW + eased * (vw - startW);
        rectX = ((vw - startW) / 2) * (1 - eased);
        rectY = (yStart * (1 - eased)) + scrollY;
        rectH = hMiddle + eased * (vh - hMiddle);
        rectRx = 15 * (1 - eased);
        textProgress = 1;
      }

      if (maskRect) {
        maskRect.setAttribute("x", rectX);
        maskRect.setAttribute("y", rectY);
        maskRect.setAttribute("width", rectW);
        maskRect.setAttribute("height", rectH);
        maskRect.setAttribute("rx", rectRx);
      }

      elements.forEach((item, index) => {
        if (!item.el) return;

        const startCoords = getElementPos(item.el, item.start.box, item.start.corner, item.start.col, item.start.row);
        const endCoords = getElementPos(item.el, item.end.box, item.end.corner, item.end.col, item.end.row);

        let x = startCoords.x + textProgress * (endCoords.x - startCoords.x);
        let y = startCoords.y + textProgress * (endCoords.y - startCoords.y);

        if (elapsed > 1200) {
          const timeFactor = (elapsed - 1200) * 0.0025;
          x += Math.sin(timeFactor + index * 1.5) * 4;
          y += Math.cos(timeFactor * 0.8 + index * 1.2) * 3;
        }

        if (elapsed > 3000) {
          const pFade = Math.min(1, (elapsed - 3000) / 800);
          item.el.style.opacity = 1 - pFade;
        } else {
          item.el.style.opacity = 1;
        }

        item.el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });

      if (elapsed < duration) {
        requestAnimationFrame(animate);
      } else {
        if (contentMask) {
          contentMask.classList.add("revealed");
        }
        if (preloader) {
          preloader.style.display = "none";
          preloader.classList.add("done");
        }
      }
    }

    requestAnimationFrame(animate);


/* ═══════════════════════════════════════════════════════════
   4. PROJECTS ENGINE & 3D ARCHITECTURE (projects.html lines 1698-3126)
   ═══════════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════
       REGISTER PLUGINS
       ═══════════════════════════════════════════════════════ */
    

    /* ═══════════════════════════════════════════════════════
       PROJECT DATA CONFIG
       ═══════════════════════════════════════════════════════ */
    const PROJECTS = {
      hackathons: {
        title: 'Hackathons & Awards',
        sub: 'Rapid builds, multi-agent frameworks, and prototypes developed under intense time constraints.',
        tags: ['FastAPI', 'Next.js', 'LangChain', 'Rapid Prototyping'],
        bg: 'var(--phackathons-bg)', glow: 'var(--phackathons-glow)', accent: 'var(--phackathons-accent)',
        tz: 'America/New_York', tzLabel: 'NYC',
        bentoLayout: [
          { size: 'hero', overline: 'Overview', heading: 'Hackathons & Rapid Builds', html: '<p class="cs-bento-body">A curated showcase of rapid prototypes, APIs, and AI-native products built during competitive hackathons. Features include real-time multi-agent start-up roadmapping assistants and SQLite forensics ledgers.</p><p class="cs-bento-body" style="margin-top:1.5vh;color:var(--text-primary)"><strong>Engineering Philosophy:</strong> Deployed, scalable, and responsive builds under high pressure.</p>' },
          { size: 'meta', overline: 'Awards & Profile', html: '<div class="cs-meta-grid"><div class="cs-meta-item"><span class="cs-meta-label">ByteHearts 2026</span><span class="cs-meta-value">🏆 Finalist / Deployed Platform</span></div><div class="cs-meta-item"><span class="cs-meta-label">Core Tech</span><span class="cs-meta-value">Python, WebGL, React</span></div><div class="cs-meta-item"><span class="cs-meta-label">Repositories</span><span class="cs-meta-value">12+ Active Repos</span></div></div>' },
          { size: 'full', overline: 'Featured Build', heading: 'Adaptive-AI Operational Intelligence', html: '<p class="cs-bento-body" style="margin-bottom:2vh">Deploys 6 specialized reasoning agents inside a FastAPI backend and React frontend to automate SaaS roadmapping.</p><div class="cs-link-row"><a href="https://github.com/P-mohith230/Adaptive-AI" target="_blank" rel="noopener" class="cs-link-btn cs-link-btn--primary">📂 Github Repo</a></div>' }
        ]
      },
      one: {
        title: 'Adaptive-AI',
        sub: 'AI-Native Operational Intelligence Platform — deploys 6 specialized reasoning agents that automate bottleneck analysis, SaaS matching, and AI roadmap generation for startups.',
        tags: ['TypeScript', 'FastAPI', 'Multi-Agent AI', 'Hackathon 2026'],
        bg: 'var(--p1-bg)', glow: 'var(--p1-glow)', accent: 'var(--p1-accent)',
        tz: 'America/New_York', tzLabel: 'NYC',
        bentoLayout: [
          { size: 'hero', overline: 'Overview', heading: 'AI-Native Operational Intelligence', html: '<p class="cs-bento-body">A state-of-the-art multi-agent reasoning system that helps startups discover, evaluate, and adopt the right AI infrastructure &mdash; powered by 6 specialized agents, 3 LLM models, and real-time market intelligence.</p><p class="cs-bento-body" style="margin-top:1.5vh;color:var(--text-primary)"><strong>Mission:</strong> Democratize AI adoption intelligence &mdash; enabling startups of all sizes to make data-driven, strategic decisions about their AI infrastructure.</p>' },
          { size: 'meta', overline: 'Project Details', html: '<div class="cs-meta-grid"><div class="cs-meta-item"><span class="cs-meta-label">Role</span><span class="cs-meta-value">Lead Developer &amp; Architect</span></div><div class="cs-meta-item"><span class="cs-meta-label">Team</span><span class="cs-meta-value">Pagadala Mohith &amp; Sivada Nikhil Reddy</span></div><div class="cs-meta-item"><span class="cs-meta-label">Event</span><span class="cs-meta-value">ByteHearts &times; Ranovex Hackathon 2026</span></div><div class="cs-meta-item"><span class="cs-meta-label">Status</span><span class="cs-meta-value">🟢 Live &amp; Deployed</span></div><div class="cs-meta-item"><span class="cs-meta-label">License</span><span class="cs-meta-value">CC BY-NC 4.0</span></div><div class="cs-meta-item"><span class="cs-meta-label">Stars</span><span class="cs-meta-value">⭐ 3</span></div></div>' },
          { size: 'quarter', metric: 6, metricLabel: 'AI Agents' },
          { size: 'quarter', metric: 3, metricLabel: 'LLM Models' },
          { size: 'quarter', metric: 8, metricLabel: 'Data Sheets' },
          { size: 'quarter', metric: 3, metricLabel: 'Phases' },
          { size: 'half', overline: 'The Challenge', heading: '1,000+ AI Tools, Zero Clarity', html: '<p class="cs-bento-body">Modern startup founders are overwhelmed by over 1,000 AI tools flooding the market. They waste valuable engineering months evaluating tools that fail to fit their workflows, overpay for underutilized SaaS subscriptions, and overlook emerging open-source models that could dramatically enhance their product velocity.</p>' },
          { size: 'half', overline: 'The Approach', heading: 'Automated CTO-Level Consultant', html: '<p class="cs-bento-body">AdaptiveAI deploys 6 specialized reasoning agents across a 3-phase pipeline &mdash; analyzing bottlenecks, matching tools, scoring sentiment, forecasting trends, calculating ROI, and synthesizing everything into a custom AI roadmap for any startup.</p>' },
          { size: 'full', overline: 'Architecture', heading: 'Multi-Agent Orchestration Pipeline', html: '<p class="cs-bento-body" style="margin-bottom:2.5vh">A decoupled, asynchronous architecture separating the Next.js 16 / React 19 client from the FastAPI / Python backend service layer.</p><div class="cs-3d-arch-container" id="3d-arch-one"><canvas class="cs-3d-canvas"></canvas><div class="cs-3d-tooltip">Hover over a node to inspect system layer</div></div><table class="cs-phase-table" style="margin-top:3vh"><thead><tr><th>Phase</th><th>Description</th><th>Agents</th></tr></thead><tbody><tr><td class="cs-phase-name">Phase 1 &mdash; Parallel</td><td>4 agents run simultaneously analyzing bottlenecks, tools, sentiment, trends</td><td>Workflow, Research, Sentiment, Trend</td></tr><tr><td class="cs-phase-name">Phase 2 &mdash; Dependent</td><td>ROI agent calculates financial projections using Phase 1 results</td><td>ROI Agent</td></tr><tr><td class="cs-phase-name">Phase 3 &mdash; Synthesis</td><td>Strategy agent synthesizes all outputs into a unified roadmap</td><td>Strategy Agent</td></tr></tbody></table>' },
          { size: 'full', overline: 'Tech Stack', heading: 'The Engineering Foundation', html: '<p class="cs-bento-body" style="margin-bottom:2vh">Built on a modern, high-performance stack spanning frontend, backend, AI models, and data infrastructure.</p><div class="cs-tech-pills"><span class="cs-tech-pill cs-tech-pill--accent">Next.js 16</span><span class="cs-tech-pill cs-tech-pill--accent">React 19</span><span class="cs-tech-pill cs-tech-pill--accent">FastAPI</span><span class="cs-tech-pill">Python</span><span class="cs-tech-pill">TypeScript</span><span class="cs-tech-pill cs-tech-pill--accent">Llama 4 Scout</span><span class="cs-tech-pill">Llama 3.3 70B</span><span class="cs-tech-pill">Groq Compound</span><span class="cs-tech-pill">Google Sheets API</span><span class="cs-tech-pill">Async HTTPX</span><span class="cs-tech-pill">Three.js</span><span class="cs-tech-pill">GSAP</span><span class="cs-tech-pill">BeautifulSoup4</span><span class="cs-tech-pill">Vader Sentiment</span><span class="cs-tech-pill">Reddit API</span><span class="cs-tech-pill">GitHub API</span></div>' },
          { size: 'third', html: '<span class="cs-feature-icon">🤖</span><div class="cs-feature-title">6 Specialized AI Agents</div><div class="cs-feature-desc">Each agent has a distinct reasoning role &mdash; from workflow analysis to strategic roadmap synthesis.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">💾</span><div class="cs-feature-title">Dual-Layer Storage</div><div class="cs-feature-desc">Cloud-local hybrid with automatic failover and delta sync between Google Sheets and local Excel.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">📡</span><div class="cs-feature-title">Market Intelligence</div><div class="cs-feature-desc">Real-time trust &amp; viability scoring from Reddit, GitHub, ProductHunt, and Hacker News.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">🏢</span><div class="cs-feature-title">Startup Digital Twin</div><div class="cs-feature-desc">Maps operational layers into an interactive representation for proactive vulnerability detection.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">🌐</span><div class="cs-feature-title">3D Orbital Visualization</div><div class="cs-feature-desc">Interactive WebGL-powered visualization of agent reasoning chains using Three.js.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">🏆</span><div class="cs-feature-title">Hackathon Project</div><div class="cs-feature-desc">Built for the ByteHearts &times; Ranovex AI Product Hackathon 2026.</div>' },
          { size: 'cta', overline: 'Explore', heading: 'See It Live', html: '<p class="cs-bento-body" style="margin-bottom:2vh">Experience the platform live or explore the source code on GitHub.</p><div class="cs-link-row"><a href="https://frontend-production-b552.up.railway.app/" target="_blank" rel="noopener" class="cs-link-btn cs-link-btn--primary">🔗 Live Demo</a><a href="https://github.com/P-mohith230/Adaptive-AI" target="_blank" rel="noopener" class="cs-link-btn">📂 GitHub Repository</a></div>' },
          { size: 'cta', overline: 'Built At', heading: 'Hackathon 2026', html: '<p class="cs-bento-body">ByteHearts &times; Ranovex AI Product Hackathon &mdash; built by Pagadala Mohith &amp; Sivada Nikhil Reddy.</p>' }
        ]
      },
      two: {
        title: 'LexHelix',
        sub: 'Dual-Engine Legal Analytics & Digital Safety Ecosystem — bridging digital forensics and legal analytics through a shared GPU-accelerated 3D rendering pipeline.',
        tags: ['Python', 'NLP / OCR', 'Three.js', 'Legal Tech'],
        bg: 'var(--p2-bg)', glow: 'var(--p2-glow)', accent: 'var(--p2-accent)',
        tz: 'America/Los_Angeles', tzLabel: 'SFO',
        bentoLayout: [
          { size: 'hero', overline: 'Overview', heading: 'Legal Analytics Meets Digital Safety', html: '<p class="cs-bento-body">A premium, high-fidelity dark-mode platform housing two powerful real-time web applications under a unified neon-cyber aesthetic &mdash; a judicial case analyzer for legal professionals and a cyberbullying detection system for digital safety.</p><p class="cs-bento-body" style="margin-top:1.5vh;color:var(--text-primary)"><strong>The Vision:</strong> Revolutionize legal document analysis and digital communication safety under a unified platform. LexHelix bridges the gap between digital forensics and legal analytics through a shared 3D rendering pipeline.</p>' },
          { size: 'meta', overline: 'Project Details', html: '<div class="cs-meta-grid"><div class="cs-meta-item"><span class="cs-meta-label">Role</span><span class="cs-meta-value">Full-Stack Developer</span></div><div class="cs-meta-item"><span class="cs-meta-label">Framework</span><span class="cs-meta-value">Streamlit + Three.js</span></div><div class="cs-meta-item"><span class="cs-meta-label">Status</span><span class="cs-meta-value">🟢 Live &amp; Deployed</span></div><div class="cs-meta-item"><span class="cs-meta-label">License</span><span class="cs-meta-value">Open Source</span></div><div class="cs-meta-item"><span class="cs-meta-label">Engines</span><span class="cs-meta-value">2 (Judicial + Safety)</span></div><div class="cs-meta-item"><span class="cs-meta-label">Visualization</span><span class="cs-meta-value">GPU-Accelerated 3D</span></div></div>' },
          { size: 'quarter', metric: 2, metricLabel: 'AI Engines' },
          { size: 'quarter', metric: 10, metricLabel: 's Auto-Censor' },
          { size: 'quarter', metric: 3, metricLabel: '3D Charts' },
          { size: 'quarter', metric: 5, metricLabel: 'NLP Models' },
          { size: 'half', overline: 'The Challenge', heading: 'Bridging Forensics & Law', html: '<p class="cs-bento-body">Legal professionals face mountains of judicial documents that take weeks to parse manually. Meanwhile, cyberbullying victims have no way to systematically collect and present digital harassment evidence for legal proceedings.</p>' },
          { size: 'half', overline: 'The Approach', heading: 'Unified Forensic Pipeline', html: '<p class="cs-bento-body">While the two engines serve different front-line scenarios, they are deeply integrated beneath the surface through a forensic evidence bridge &mdash; AegisChat toxicity logs serve as forensic evidence that feeds directly into the judicial case analyzer.</p>' },
          { size: 'full', overline: 'Architecture', heading: 'The Digital Forensics Pipeline', html: '<p class="cs-bento-body" style="margin-bottom:2.5vh">Two engines connected through a shared GPU-accelerated 3D visualization layer and SQLite behavioral ledger.</p><div class="cs-3d-arch-container" id="3d-arch-two"><canvas class="cs-3d-canvas"></canvas><div class="cs-3d-tooltip">Hover over a node to inspect system layer</div></div>' },
          { size: 'full', overline: 'Tech Stack', heading: 'The Engineering Foundation', html: '<p class="cs-bento-body" style="margin-bottom:2vh">A powerful NLP and visualization stack combining OCR, natural language processing, and GPU-accelerated 3D rendering.</p><div class="cs-tech-pills"><span class="cs-tech-pill cs-tech-pill--accent">Streamlit</span><span class="cs-tech-pill cs-tech-pill--accent">Three.js</span><span class="cs-tech-pill cs-tech-pill--accent">WebGL</span><span class="cs-tech-pill">Python</span><span class="cs-tech-pill cs-tech-pill--accent">Tesseract OCR</span><span class="cs-tech-pill">spaCy / NLTK</span><span class="cs-tech-pill">SQLite</span><span class="cs-tech-pill">Custom CSS</span><span class="cs-tech-pill">Streamlit Cloud</span></div>' },
          { size: 'third', html: '<span class="cs-feature-icon">🔗</span><div class="cs-feature-title">Evidence Bridge</div><div class="cs-feature-desc">AegisChat toxicity logs serve as forensic evidence that feeds directly into the judicial case analyzer.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">📁</span><div class="cs-feature-title">Multi-Format OCR</div><div class="cs-feature-desc">Supports courtroom briefs, PDFs, and scanned images via Tesseract-assisted processing.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">🧠</span><div class="cs-feature-title">NLP Judgment Summarizer</div><div class="cs-feature-desc">Extracts crucial legal points using multiple selectable mathematical/NLP techniques.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">⏱️</span><div class="cs-feature-title">10-Second Countdown</div><div class="cs-feature-desc">Real-time toxicity detection with dynamic CSS blur and automated censoring.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">📊</span><div class="cs-feature-title">3D Case Analytics</div><div class="cs-feature-desc">Volumetric WebGL charts tracking pending workloads and disposition cycles.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">📋</span><div class="cs-feature-title">Behavioral Ledger</div><div class="cs-feature-desc">Persistent SQLite audit trail for harassment litigation and cumulative profile stats.</div>' },
          { size: 'cta', overline: 'Explore', heading: 'See It Live', html: '<p class="cs-bento-body" style="margin-bottom:2vh">Explore the main legal analyzer or try the WhatsApp cyberbullying detection demo.</p><div class="cs-link-row"><a href="https://lexhelix.streamlit.app/" target="_blank" rel="noopener" class="cs-link-btn cs-link-btn--primary">🔗 Live Demo &mdash; Main</a><a href="https://lexhelix-whatsapp.streamlit.app/" target="_blank" rel="noopener" class="cs-link-btn cs-link-btn--primary">🔗 Live Demo &mdash; WhatsApp</a><a href="https://github.com/P-mohith230/LexHelix" target="_blank" rel="noopener" class="cs-link-btn">📂 GitHub Repository</a></div>' },
          { size: 'cta', overline: 'Dual Engine', heading: 'Two Apps, One Vision', html: '<p class="cs-bento-body">Judicial analytics and digital safety &mdash; connected through a shared GPU-accelerated 3D rendering pipeline and forensic evidence bridge.</p>' }
        ]
      },
      three: {
        title: 'Synapse-3D',
        sub: 'A single-file dashboard to chat with and compare 50+ free AI models side-by-side in real-time — zero dependencies, pure HTML5.',
        tags: ['HTML5', 'WebGL', 'Parallel SSE', 'Zero Dependencies'],
        bg: 'var(--p3-bg)', glow: 'var(--p3-glow)', accent: 'var(--p3-accent)',
        tz: 'America/Los_Angeles', tzLabel: 'SFO',
        bentoLayout: [
          { size: 'hero', overline: 'Overview', heading: 'Compare AI Models in Real-Time', html: '<p class="cs-bento-body">A premium, lightweight single-page dashboard for chatting with and comparing multiple free AI models &mdash; DeepSeek, Llama, Qwen, Gemini &mdash; side-by-side in real-time. The entire application is packed into a single HTML file with zero dependencies.</p><p class="cs-bento-body" style="margin-top:1.5vh;color:var(--text-primary)"><strong>Flagship Feature:</strong> <em>All AI Mode</em> &mdash; send one message and see responses from 4 different models streaming simultaneously.</p>' },
          { size: 'meta', overline: 'Project Details', html: '<div class="cs-meta-grid"><div class="cs-meta-item"><span class="cs-meta-label">Role</span><span class="cs-meta-value">Solo Developer</span></div><div class="cs-meta-item"><span class="cs-meta-label">Architecture</span><span class="cs-meta-value">Single HTML5 File</span></div><div class="cs-meta-item"><span class="cs-meta-label">Status</span><span class="cs-meta-value">🟢 Live &amp; Deployed</span></div><div class="cs-meta-item"><span class="cs-meta-label">License</span><span class="cs-meta-value">MIT</span></div><div class="cs-meta-item"><span class="cs-meta-label">Models</span><span class="cs-meta-value">50+ Free AI Models</span></div><div class="cs-meta-item"><span class="cs-meta-label">FPS</span><span class="cs-meta-value">60 (GPU-Accelerated)</span></div></div>' },
          { size: 'quarter', metric: 50, metricSuffix: '+', metricLabel: 'AI Models' },
          { size: 'quarter', metric: 4, metricLabel: 'Side-by-Side' },
          { size: 'quarter', metric: 60, metricLabel: 'FPS Target' },
          { size: 'quarter', metric: 0, metricLabel: 'Dependencies' },
          { size: 'half', overline: 'The Challenge', heading: 'One Prompt, Multiple AI Brains', html: '<p class="cs-bento-body">When testing different AI models, opening multiple tabs, copying prompts, and managing different API keys is painfully slow and fragmented. There is no simple way to see how different models respond to the same prompt side by side.</p>' },
          { size: 'half', overline: 'The Approach', heading: 'Parallel SSE Streaming', html: '<p class="cs-bento-body">No frameworks, no installation, no servers to maintain &mdash; just a single HTML file that connects directly to free AI endpoints via Server-Sent Events. The parallel SSE dispatcher fires all model requests simultaneously and streams responses in real-time.</p>' },
          { size: 'full', overline: 'Architecture', heading: 'Parallel SSE Streaming Engine', html: '<p class="cs-bento-body" style="margin-bottom:2.5vh">Zero-dependency architecture connecting directly to free AI providers via parallel Server-Sent Events.</p><div class="cs-3d-arch-container" id="3d-arch-three"><canvas class="cs-3d-canvas"></canvas><div class="cs-3d-tooltip">Hover over a node to inspect system layer</div></div>' },
          { size: 'full', overline: 'Tech Stack', heading: 'The Engineering Foundation', html: '<p class="cs-bento-body" style="margin-bottom:2vh">A deliberately minimal yet powerful stack &mdash; proving exceptional UX needs no heavy frameworks.</p><div class="cs-tech-pills"><span class="cs-tech-pill cs-tech-pill--accent">HTML5 (Single File)</span><span class="cs-tech-pill cs-tech-pill--accent">Three.js</span><span class="cs-tech-pill cs-tech-pill--accent">WebGL</span><span class="cs-tech-pill cs-tech-pill--accent">Server-Sent Events</span><span class="cs-tech-pill">OpenRouter API</span><span class="cs-tech-pill">Groq API</span><span class="cs-tech-pill">Glassmorphism CSS</span><span class="cs-tech-pill">Custom Animations</span><span class="cs-tech-pill">GPU Rendering</span></div>' },
          { size: 'third', html: '<span class="cs-feature-icon">⚡</span><div class="cs-feature-title">All AI Mode</div><div class="cs-feature-desc">Send one prompt and watch 4 AI models stream responses simultaneously side-by-side.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">📄</span><div class="cs-feature-title">Zero Dependencies</div><div class="cs-feature-desc">The entire application lives in one HTML file. No frameworks, no npm, no build tools, no servers.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">🤖</span><div class="cs-feature-title">50+ Free Models</div><div class="cs-feature-desc">Pre-configured connections to DeepSeek, Llama, Qwen, Gemini, and more via OpenRouter &amp; Groq.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">🌌</span><div class="cs-feature-title">Animated Orbit Login</div><div class="cs-feature-desc">A beautiful login screen with interactive orbiting icons representing different AI models.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">🎨</span><div class="cs-feature-title">Premium Glassmorphism</div><div class="cs-feature-desc">Gorgeous dark-mode dashboard with clean gradients, glowing buttons, and smooth typing animations.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">🔧</span><div class="cs-feature-title">Advanced Settings</div><div class="cs-feature-desc">Temperature, max tokens, and system prompt customization per model for precise control.</div>' },
          { size: 'cta', overline: 'Explore', heading: 'See It Live', html: '<p class="cs-bento-body" style="margin-bottom:2vh">Try the live dashboard or explore the single-file source code.</p><div class="cs-link-row"><a href="https://p-mohith230.github.io/synapse-3d-multi_bagger-AI-chat/" target="_blank" rel="noopener" class="cs-link-btn cs-link-btn--primary">🔗 Live Demo</a><a href="https://github.com/P-mohith230/synapse-3d-multi_bagger-AI-chat" target="_blank" rel="noopener" class="cs-link-btn">📂 GitHub Repository</a></div>' },
          { size: 'cta', overline: 'Philosophy', heading: 'Zero-Dependency Power', html: '<p class="cs-bento-body">Proving that exceptional user experience and powerful functionality need zero frameworks &mdash; just pure HTML5, CSS, and JavaScript.</p>' }
        ]
      },
      four: {
        title: 'Aether Quant',
        sub: 'Institutional-grade algorithmic telemetry platform — visualizing and backtesting EMA-RSI crossover strategies on BTC/USDT with real-time 3D dashboards.',
        tags: ['Python', 'Algo Trading', 'EMA / RSI', 'WebGL'],
        bg: 'var(--p4-bg)', glow: 'var(--p4-glow)', accent: 'var(--p4-accent)',
        tz: 'America/New_York', tzLabel: 'NYC',
        bentoLayout: [
          { size: 'hero', overline: 'Overview', heading: 'Institutional-Grade Algorithmic Trading', html: '<p class="cs-bento-body">A high-performance quantitative telemetry engine that visualizes and backtests algorithmic trading strategies with real-time data pipelines &mdash; targeting BTC/USDT with EMA crossover and RSI momentum filtering.</p><p class="cs-bento-body" style="margin-top:1.5vh;color:var(--text-primary)"><strong>The Strategy:</strong> An adaptive EMA Trend Crossover model integrated with an RSI Momentum Filter. Buy triggers are strictly locked to high-probability oversold regions (RSI &lt; 30), eliminating false breakouts.</p>' },
          { size: 'meta', overline: 'Project Details', html: '<div class="cs-meta-grid"><div class="cs-meta-item"><span class="cs-meta-label">Role</span><span class="cs-meta-value">Quant Developer</span></div><div class="cs-meta-item"><span class="cs-meta-label">Framework</span><span class="cs-meta-value">Streamlit + Plotly</span></div><div class="cs-meta-item"><span class="cs-meta-label">Status</span><span class="cs-meta-value">🟢 Live &amp; Deployed</span></div><div class="cs-meta-item"><span class="cs-meta-label">License</span><span class="cs-meta-value">MIT</span></div><div class="cs-meta-item"><span class="cs-meta-label">Asset</span><span class="cs-meta-value">BTC / USDT</span></div><div class="cs-meta-item"><span class="cs-meta-label">Grade</span><span class="cs-meta-value">Institutional-Grade</span></div></div>' },
          { size: 'quarter', metric: 9, metricLabel: 'EMA Fast' },
          { size: 'quarter', metric: 21, metricLabel: 'EMA Slow' },
          { size: 'quarter', metric: 14, metricLabel: 'RSI Period' },
          { size: 'quarter', metric: 3, metricLabel: 'Signal Types' },
          { size: 'half', overline: 'The Challenge', heading: 'Eliminating False Breakouts', html: '<p class="cs-bento-body">Moving average crossover strategies are plagued by false signals in range-bound markets. Traders need a way to filter high-probability entries from noise &mdash; and visualize multi-variable crossovers in real-time to make confident decisions.</p>' },
          { size: 'half', overline: 'The Approach', heading: 'Dual-Indicator Confluence', html: '<p class="cs-bento-body">The engine combines EMA crossover for structural trend identification with RSI momentum confirmation &mdash; two independent signals converging into one high-probability entry point. Strict oversold/overbought gating eliminates noise.</p><table class="cs-phase-table" style="margin-top:2vh"><thead><tr><th>Signal</th><th>Condition</th><th>Purpose</th></tr></thead><tbody><tr><td class="cs-phase-name">🟢 Buy</td><td>EMA 9 crosses above EMA 21 AND RSI &lt; 30</td><td>Oversold pullback entry</td></tr><tr><td class="cs-phase-name">🔴 Sell</td><td>EMA 9 crosses below EMA 21 AND RSI &gt; 70</td><td>Overbought exit</td></tr><tr><td class="cs-phase-name">🔵 Filter</td><td>RSI 14-period oscillator</td><td>Eliminates false breakouts</td></tr></tbody></table>' },
          { size: 'full', overline: 'Architecture', heading: 'Signal → Decision → Telemetry', html: '<p class="cs-bento-body" style="margin-bottom:2.5vh">A three-stage pipeline: signal generation, decision filtering, and 3D telemetry visualization.</p><div class="cs-3d-arch-container" id="3d-arch-four"><canvas class="cs-3d-canvas"></canvas><div class="cs-3d-tooltip">Hover over a node to inspect system layer</div></div>' },
          { size: 'full', overline: 'Tech Stack', heading: 'The Engineering Foundation', html: '<p class="cs-bento-body" style="margin-bottom:2vh">A Python-based quantitative computing stack with GPU-accelerated visualization for real-time telemetry.</p><div class="cs-tech-pills"><span class="cs-tech-pill cs-tech-pill--accent">Python</span><span class="cs-tech-pill cs-tech-pill--accent">Streamlit</span><span class="cs-tech-pill cs-tech-pill--accent">Plotly</span><span class="cs-tech-pill cs-tech-pill--accent">WebGL 3D Charts</span><span class="cs-tech-pill">NumPy</span><span class="cs-tech-pill">Pandas</span><span class="cs-tech-pill">EMA-9/21 Crossover</span><span class="cs-tech-pill">RSI-14 Oscillator</span><span class="cs-tech-pill">BTC/USDT Data Feeds</span></div>' },
          { size: 'third', html: '<span class="cs-feature-icon">📈</span><div class="cs-feature-title">Dual-Indicator Strategy</div><div class="cs-feature-desc">EMA crossover isolates structural trends while RSI confirms momentum &mdash; two signals, one entry.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">🛡️</span><div class="cs-feature-title">Anti-False-Breakout</div><div class="cs-feature-desc">RSI gate strictly locks buy triggers to oversold regions (RSI &lt; 30), filtering noise in ranging markets.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">🖥️</span><div class="cs-feature-title">3D Telemetry Dashboard</div><div class="cs-feature-desc">Real-time GPU-accelerated visualization of multi-variable crossovers using WebGL and Plotly.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">📊</span><div class="cs-feature-title">Full Backtesting</div><div class="cs-feature-desc">Historical performance simulation with win rate, drawdown, and Sharpe ratio metrics.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">₿</span><div class="cs-feature-title">BTC/USDT Focused</div><div class="cs-feature-desc">Specifically tuned for Bitcoin/Tether perpetual pair with live and historical data feeds.</div>' },
          { size: 'third', html: '<span class="cs-feature-icon">⚡</span><div class="cs-feature-title">Institutional Grade</div><div class="cs-feature-desc">Professional-quality engine built with quantitative computing standards for serious traders.</div>' },
          { size: 'cta', overline: 'Explore', heading: 'See It Live', html: '<p class="cs-bento-body" style="margin-bottom:2vh">Explore the live trading telemetry platform or review the strategy source code.</p><div class="cs-link-row"><a href="https://aether-3d-quant--ema-rsi--strategy.streamlit.app/" target="_blank" rel="noopener" class="cs-link-btn cs-link-btn--primary">🔗 Live Demo</a><a href="https://github.com/P-mohith230/EMA-9-by-21-RSI-Pullback-Strategy-BTCUSDT" target="_blank" rel="noopener" class="cs-link-btn">📂 GitHub Repository</a></div>' },
          { size: 'cta', overline: 'Strategy', heading: 'EMA 9×21 × RSI-14', html: '<p class="cs-bento-body">A quantitative trading strategy combining Exponential Moving Average crossovers with Relative Strength Index momentum filtering on BTC/USDT.</p>' }
        ]
      }
    };


    /* ═══════════════════════════════════════════════════════
       ELEMENT REFERENCES
       ═══════════════════════════════════════════════════════ */
    const cursor = document.getElementById('cursor');
    const introEl = document.getElementById('intro');
    const hubEl = document.getElementById('hub');
    const csEl = document.getElementById('case-study');
    const navDock = document.getElementById('nav-dock');
    const csBack = document.getElementById('cs-back');
    const dockName = document.getElementById('dock-name');
    const dockClock = document.getElementById('dock-clock');

    let activeProject = null;
    let hoveredProject = null;
    let activeSTs = [];
    let activeThreeScenes = []; // Track active Three.js instances for cleanup
    let clockTimer = null;
    let ambientTweens = [];

    /* ═══════════════════════════════════════════════════════
       SOUND WAVE BARS (Project Four)
       ═══════════════════════════════════════════════════════ */
    (function buildWaveBars() {
      const w = document.getElementById('p4-wave');
      if (!w) return;
      for (let i = 0; i < 45; i++) {
        const bar = document.createElement('div');
        bar.className = 'p4-bar';
        bar.style.height = (15 + Math.random() * 70) + '%';
        w.appendChild(bar);
      }
    })();

    /* ═══════════════════════════════════════════════════════
       CUSTOM CURSOR
       ═══════════════════════════════════════════════════════ */
    const cursorX = gsap.quickTo(cursor, 'x', { duration: 0.12, ease: 'power2.out' });
    const cursorY = gsap.quickTo(cursor, 'y', { duration: 0.12, ease: 'power2.out' });
    document.addEventListener('mousemove', e => {
      cursorX(e.clientX - 5);
      cursorY(e.clientY - 5);
    });
    document.querySelectorAll('.tab-link, .cs-back, .p4-btn').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
    });


    /* ═══════════════════════════════════════════════════════
       1. INTRO SEQUENCE
       ═══════════════════════════════════════════════════════ */
    function playIntro() {
      const tl = gsap.timeline({
        delay: 0.4,
        defaults: { ease: 'expo.inOut' },
        onComplete: revealHub
      });

      tl.to('.intro-side.is-left', { x: 35, duration: 0.55 }, 0)
        .to('.intro-side.is-right', { x: -35, duration: 0.55 }, 0)
        .to('.intro-center', { scale: 6, borderRadius: 0, duration: 1.3 }, 0.3)
        .to('.intro-side', { autoAlpha: 0, duration: 0.35 }, 0.35)
        .to('.intro-center-text', { autoAlpha: 0, duration: 0.25 }, 0.45)
        .to('.intro-tagline', { autoAlpha: 0, y: 15, duration: 0.25 }, 0.35);
    }

    function revealHub() {
      gsap.set(introEl, { autoAlpha: 0 });
      gsap.set(hubEl, { visibility: 'visible' });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.tab-directory-header', { autoAlpha: 0, y: 20, duration: 0.5 }, 0)
        .from('.tab-link', { autoAlpha: 0, y: 50, duration: 0.7, stagger: 0.08 }, 0.1)
        .from('.tab-counter', { autoAlpha: 0, x: -10, duration: 0.4, stagger: 0.08 }, 0.2)
        .from('.hub-hint', { autoAlpha: 0, duration: 0.4 }, 0.5);
    }

    function killAmbient() {
      ambientTweens.forEach(t => t.kill());
      ambientTweens = [];
    }

    /* ═══════════════════════════════════════════════════════
       2. HOVER — VIEWPORT-BASED SLIDING PREVIEW CARD
       ═══════════════════════════════════════════════════════ */
    const previewCard = document.getElementById('preview-card');
    const allPanels = document.querySelectorAll('.card-panel');
    const tabItems = document.querySelectorAll('.tab-item');

    /* ── Per-project transition directions ──
       one:   left → right  (original door-open)
       two:   bottom → up   (rises from below)
       three: right → left  (slides in from right)
       four:  top → down    (drops from above) */
    const TRANSITIONS = {
      hackathons: {
        collapsedClip: 'inset(0% 100% 0% 0%)',
        openClip: 'inset(0% 0% 0% 0%)',
        origin: 'right center'
      },
      one: {
        collapsedClip: 'inset(0% 100% 0% 0%)',   /* hidden on the right */
        openClip: 'inset(0% 0% 0% 0%)',
        origin: 'right center'
      },
      two: {
        collapsedClip: 'inset(100% 0% 0% 0%)',   /* hidden at the top → reveals bottom-to-up */
        openClip: 'inset(0% 0% 0% 0%)',
        origin: 'center bottom'
      },
      three: {
        collapsedClip: 'inset(0% 0% 0% 100%)',   /* hidden on the left → reveals right-to-left */
        openClip: 'inset(0% 0% 0% 0%)',
        origin: 'left center'
      },
      four: {
        collapsedClip: 'inset(0% 0% 100% 0%)',   /* hidden at the bottom → reveals top-to-down */
        openClip: 'inset(0% 0% 0% 0%)',
        origin: 'center top'
      }
    };

    function setActivePanel(key) {
      allPanels.forEach(p => p.classList.remove('is-active'));
      const target = document.getElementById('panel-' + key);
      if (target) target.classList.add('is-active');
    }

    tabItems.forEach(item => {
      const key = item.dataset.project;
      const data = PROJECTS[key];
      const portal = document.getElementById('portal-' + key);
      const trans = TRANSITIONS[key];

      item.addEventListener('mouseenter', () => {
        if (activeProject) return;
        hoveredProject = key;

        setActivePanel(key);

        /* Rotate hover color to match selection */
        const link = item.querySelector('.tab-link');
        if (link) link.style.color = data.accent;

        /* gsap.to(portal, {
          clipPath: 'circle(150% at 50% 50%)',
          duration: 0.7,
          ease: 'power3.out'
        }); */

        /* ═══════════════ DIRECTIONAL ENTRANCE ═══════════════
           Each project reveals from a unique direction using
           per-project clipPath + transformOrigin configs.
           ════════════════════════════════════════════════════ */
        gsap.killTweensOf(previewCard);
        killAmbient();

        /* Reset to collapsed state (direction-specific) */
        gsap.set(previewCard, {
          scale: 0.55,
          clipPath: trans.collapsedClip,
          opacity: 0,
          filter: 'blur(10px)',
          x: 0,
          y: '-50%',
          transformOrigin: trans.origin
        });

        /* Unfold timeline: everything animates together */
        const enterTL = gsap.timeline({ overwrite: true });
        enterTL.to(previewCard, {
          scale: 1,
          clipPath: trans.openClip,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.8,
          ease: 'expo.out'
        });

        /* Ambient animations */
        if (key === 'four' && document.querySelector('#panel-four .p4-bar')) {
          ambientTweens.push(gsap.to('#panel-four .p4-bar', {
            scaleY: () => 0.25 + Math.random() * 0.75,
            duration: 0.3,
            stagger: { each: 0.015, from: 'random' },
            repeat: -1, yoyo: true, ease: 'sine.inOut'
          }));
        }
        if (key === 'two' && document.querySelector('#panel-two .p2-tile')) {
          ambientTweens.push(gsap.to('#panel-two .p2-tile', {
            y: () => -5 + Math.random() * 10,
            rotation: () => -2 + Math.random() * 4,
            duration: 2.5, repeat: -1, yoyo: true,
            ease: 'sine.inOut', stagger: 0.3
          }));
        }
        if (key === 'three' && document.querySelector('#p3-route-path')) {
          ambientTweens.push(gsap.to('#p3-route-path', {
            strokeDashoffset: -26, duration: 1.5, repeat: -1, ease: 'none'
          }));
        }
      });

      /* ═══════════════ DIRECTIONAL EXIT ═══════════════
         Reverse: card collapses back in the same direction
         it came from, using per-project clipPath config.
         ════════════════════════════════════════════════════ */
      item.addEventListener('mouseleave', () => {
        if (activeProject) return;
        hoveredProject = null;

        /* Restore original color */
        const link = item.querySelector('.tab-link');
        if (link) link.style.color = '';

        gsap.killTweensOf(previewCard);

        gsap.to(previewCard, {
          scale: 0.55,
          clipPath: trans.collapsedClip,
          opacity: 0,
          filter: 'blur(10px)',
          duration: 1.0,
          ease: 'expo.in',
          overwrite: true
        });

        /* gsap.to(portal, {
          clipPath: 'circle(0% at 50% 50%)',
          duration: 0.4,
          ease: 'power2.in'
        }); */

        killAmbient();
      });

      item.addEventListener('click', e => {
        e.preventDefault();
        if (activeProject) return;
        activeProject = key;

        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';

        killAmbient();
        gsap.killTweensOf(previewCard);

        const state = Flip.getState(previewCard);

        document.getElementById('cs-title').textContent = data.title;
        document.getElementById('cs-sub').textContent = data.sub;
        document.documentElement.style.setProperty('--project-bg', data.bg);
        document.documentElement.style.setProperty('--project-glow', data.glow);
        document.documentElement.style.setProperty('--project-accent', data.accent);

        const tagsEl = document.getElementById('cs-tags');
        tagsEl.innerHTML = '';
        data.tags.forEach(t => {
          const span = document.createElement('span');
          span.className = 'cs-tag';
          span.textContent = t;
          tagsEl.appendChild(span);
        });

        const sectionsEl = document.getElementById('cs-sections');
        sectionsEl.innerHTML = '';
        if (data.bentoLayout) {
          const grid = document.createElement('div');
          grid.className = 'cs-bento';
          grid.style.setProperty('--project-glow', data.glow);
          data.bentoLayout.forEach((tile, idx) => {
            const el = document.createElement('div');
            el.className = 'cs-bento-tile cs-bento-tile--' + tile.size;
            el.dataset.bentoIndex = idx;
            let inner = '';
            if (tile.overline) inner += '<div class="cs-bento-overline">' + tile.overline + '</div>';
            if (tile.heading) inner += '<h2 class="cs-bento-heading">' + tile.heading + '</h2>';
            if (tile.metric !== undefined) {
              const suffix = tile.metricSuffix || '';
              inner += '<div class="cs-bento-metric" data-target="' + tile.metric + '" data-suffix="' + suffix + '">0' + suffix + '</div>';
              if (tile.metricLabel) inner += '<div class="cs-bento-metric-label">' + tile.metricLabel + '</div>';
            }
            if (tile.html) inner += '<div class="cs-bento-content">' + tile.html + '</div>';
            el.innerHTML = inner;

            // Pointer Event Listener for Cursor-Origin Radial Fill Hover
            el.addEventListener('pointermove', e => {
              const rect = el.getBoundingClientRect();
              el.style.setProperty('--x', `${e.clientX - rect.left}px`);
              el.style.setProperty('--y', `${e.clientY - rect.top}px`);
            });

            grid.appendChild(el);
          });
          sectionsEl.appendChild(grid);
        }

        const dest = document.getElementById('hero-asset-destination');
        dest.appendChild(previewCard);

        /* CRITICAL: clearProps:'all' wipes every GSAP-tracked inline style
           so Flip can start from a clean element. Without this, stale
           transform/clip-path/filter values from the hover animation
           poison the Flip calculation. */
        gsap.set(previewCard, { clearProps: 'all' });
        gsap.set(previewCard, {
          position: 'relative',
          right: 'auto', top: 'auto',
          x: 0, y: 0,
          scale: 1,
          clipPath: 'inset(0 0% 0 0)',
          opacity: 1,
          filter: 'blur(0px)',
          transformOrigin: 'center center'
        });

        gsap.set(csEl, { visibility: 'visible', autoAlpha: 1 });
        gsap.to(hubEl, { autoAlpha: 0, duration: 0.35, ease: 'power2.in' });

        gsap.to(portal, {
          autoAlpha: 0, duration: 0.7, delay: 0.25,
          onComplete: () => gsap.set(portal, { clipPath: 'circle(0% at 50% 50%)' })
        });

        /* Flip.from() with 3D flip — DO NOT use clearProps here.
           We manage cleanup in the back button instead.
           The 3D rotation is applied to .card-inner (child) so it
           doesn't conflict with Flip's positional transform on the parent. */

        /* Temporarily allow backface visibility so card stays visible during spin */
        gsap.set(previewCard, { backfaceVisibility: 'visible' });

        const cardInner = previewCard.querySelector('.card-inner');

        Flip.from(state, {
          duration: 1.6,
          ease: 'power3.inOut',
          absolute: true,
          onComplete: () => {
            /* After Flip lands, clear any residual Flip inline
               styles and re-apply the settled hero state cleanly */
            gsap.set(previewCard, { clearProps: 'transform' });
            gsap.set(previewCard, {
              position: 'relative',
              x: 0, y: 0, scale: 1,
              clipPath: 'inset(0 0% 0 0)',
              opacity: 1, filter: 'blur(0px)',
              backfaceVisibility: 'hidden'
            });
            gsap.set(cardInner, { rotationY: 0, clearProps: 'transform' });
            initCaseStudySTs();
          }
        });

        /* 3D flip on .card-inner — runs concurrently with Flip */
        gsap.fromTo(cardInner,
          { rotationY: 0 },
          {
            rotationY: 360,
            duration: 1.4,
            ease: 'power2.inOut'
          }
        );

        const heroTL = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.4 });
        heroTL
          .from('#cs-title', { autoAlpha: 0, y: 45, duration: 0.7 }, 0)
          .from('#cs-sub', { autoAlpha: 0, y: 25, duration: 0.6 }, 0.1)
          .from('.cs-tag', { autoAlpha: 0, y: 15, scale: 0.9, duration: 0.5, stagger: 0.06 }, 0.22);

        gsap.set(navDock, { visibility: 'visible', y: -80 });
        gsap.to(navDock, { y: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out', delay: 0.7 });
        dockName.textContent = data.title;
        startClock(data.tz, data.tzLabel);

        gsap.set(csBack, { visibility: 'visible', autoAlpha: 0 });
        gsap.to(csBack, { autoAlpha: 1, duration: 0.4, delay: 0.8 });
      });
    });

    /* ═══════════════════════════════════════════════════════
       4. SCROLL-DRIVEN REVEALS
       ═══════════════════════════════════════════════════════ */
    let tiltListeners = [];   /* cleanup references for magnetic tilt */

    /* ═══ MANUAL WORD-SPLIT FOR HEADING ANIMATIONS ═══ */
    let splitRefs = [];  /* track split elements for revert */
    let counterTweens = [];  /* track counter tweens for cleanup */

    function splitWords(el) {
      const text = el.textContent;
      const words = text.split(/\s+/);
      el.setAttribute('aria-label', text);
      el.innerHTML = '';
      words.forEach((word, i) => {
        const wrapper = document.createElement('span');
        wrapper.className = 'cs-split-word';
        const inner = document.createElement('span');
        inner.className = 'cs-split-word-inner';
        inner.textContent = word;
        wrapper.appendChild(inner);
        el.appendChild(wrapper);
        if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      });
      splitRefs.push({ el, originalText: text });
      return el.querySelectorAll('.cs-split-word-inner');
    }

    function revertAllSplits() {
      splitRefs.forEach(({ el, originalText }) => {
        el.textContent = originalText;
        el.removeAttribute('aria-label');
      });
      splitRefs = [];
    }

    /* ═══════════════════════════════════════════════════════
       THREE.JS 3D INTERACTIVE ARCHITECTURE ENGINE
       ═══════════════════════════════════════════════════════ */
    function init3DArchitecture(container, projectKey) {
      const canvas = container.querySelector('.cs-3d-canvas');
      const tooltip = container.querySelector('.cs-3d-tooltip');
      if (!canvas) return;

      // Dynamic custom accent colors
      const ACCENTS = {
        one: '#a8ff68',
        two: '#8fb8ff',
        three: '#ff8fbd',
        four: '#ffd068'
      };
      const accentColor = ACCENTS[projectKey] || '#a8ff68';

      // Graph configurations matching the bento layout diagrams
      const graphConfigs = {
        one: {
          nodes: [
            { name: '🖥️ Landing Page', desc: '3D Hero & interactive landing pages', x: -6.0, y: 2.0, Z: 0 },
            { name: '🖥️ Dashboard', desc: 'Organization operational overview', x: -6.0, y: 0.5, Z: -1.0 },
            { name: '🖥️ AI Consultant', desc: 'Chat with 3D orbit visuals', x: -6.0, y: -1.0, Z: 1.0 },
            { name: '⚙️ FastAPI REST API', desc: 'Asynchronous Python API gateway', x: -2.0, y: 1.0, Z: 0 },
            { name: '⚙️ Agent Orchestrator', desc: 'Routing task queries to agents', x: -2.0, y: -1.0, Z: 0 },
            { name: '🤖 Workflow Agent', desc: 'Llama 4 Scout analyzing bottlenecks', x: 1.5, y: 2.2, Z: 1.0 },
            { name: '🤖 Research Agent', desc: 'Groq Compound matching SaaS tools', x: 1.5, y: 1.1, Z: -1.0 },
            { name: '🤖 Sentiment Agent', desc: 'Llama 3.3 70B trust and safety tracker', x: 1.5, y: 0.0, Z: 1.0 },
            { name: '🤖 Trend Agent', desc: 'Llama 3.3 70B tech forecast engine', x: 1.5, y: -1.1, Z: -1.0 },
            { name: '🤖 ROI Agent', desc: 'Groq Compound calculating projections', x: 3.5, y: -0.5, Z: 0.0 },
            { name: '🤖 Strategy Agent', desc: 'Llama 4 Scout synthesizing roadmap', x: 4.8, y: 0.8, Z: 0.0 },
            { name: '💾 Cloud Google Sheets', desc: 'Cloud-local hybrid repository database', x: 7.2, y: 0.0, Z: 0.0 }
          ],
          links: [[0, 3], [1, 3], [2, 3], [3, 4], [4, 5], [4, 6], [4, 7], [4, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 10], [10, 11]]
        },
        two: {
          nodes: [
            { name: '💬 WhatsApp Web UI', desc: 'Real-time communication clone', x: -6.0, y: 1.5, Z: 0 },
            { name: '💬 Aegis AI Moderation', desc: 'Toxicity filters & auto-censor countdown', x: -4.0, y: 1.5, Z: 1.0 },
            { name: '💬 Behavioral Ledger', desc: 'Persistent SQLite audit records', x: -2.0, y: 1.0, Z: -1.0 },
            { name: '📊 Sentiment Constellation', desc: 'WebGL nodes mapping emotional states', x: 1.5, y: 1.5, Z: 2.0 },
            { name: '📊 Volumetric Columns', desc: '3D visual metrics on case volume', x: 1.5, y: 0.0, Z: 2.0 },
            { name: '📊 Chronological Helix', desc: 'Timeline navigation of legal cases', x: 1.5, y: -1.5, Z: 2.0 },
            { name: '⚖️ Court Brief OCR', desc: 'Court document parser & text extractor', x: -4.0, y: -1.2, Z: -1.0 },
            { name: '⚖️ NLP Case Flow Generator', desc: 'spaCy extraction of judicial facts', x: -1.5, y: -1.2, Z: 0 },
            { name: '⚖️ Case Timeline Chronology', desc: 'Judicial stage chronology generator', x: 4.8, y: -0.5, Z: -0.5 }
          ],
          links: [[0, 1], [1, 2], [2, 6], [2, 3], [2, 4], [6, 7], [7, 8], [7, 4], [8, 5]]
        },
        three: {
          nodes: [
            { name: '👤 Prompt Input', desc: 'User prompts and comparison requests', x: -5.5, y: 1.2, Z: 0 },
            { name: '👤 Model Directory', desc: 'Simultaneous selection check-list', x: -5.5, y: -1.0, Z: 0 },
            { name: '⚡ Parallel SSE Dispatcher', desc: 'Concurrently streams multiple requests', x: -1.5, y: 0.0, Z: 1.0 },
            { name: '⚡ Three.js WebGL Engine', desc: '60fps orbital model constellation', x: 1.5, y: 1.2, Z: -1.0 },
            { name: '⚡ Glassmorphism UI', desc: 'Sleek inline custom styling', x: 1.5, y: -1.2, Z: 0.0 },
            { name: '🤖 OpenRouter API', desc: '40+ free server endpoints', x: 4.5, y: 1.5, Z: -1.5 },
            { name: '🤖 Groq API', desc: '10+ fast LPU endpoints', x: 4.5, y: -1.5, Z: 1.5 },
            { name: '📊 4-Model Panel', desc: 'Real-time comparative side-by-side stream', x: 7.2, y: 0.0, Z: 0 }
          ],
          links: [[0, 2], [1, 2], [2, 3], [2, 4], [2, 5], [2, 6], [5, 7], [6, 7], [3, 7], [4, 7]]
        },
        four: {
          nodes: [
            { name: '📡 EMA-9 Crossover', desc: 'Fast Exponential Moving Average', x: -6.0, y: 1.5, Z: -1.0 },
            { name: '📡 EMA-21 Crossover', desc: 'Slow Exponential Moving Average', x: -6.0, y: 0.0, Z: 0.0 },
            { name: '📡 RSI-14 Oscillator', desc: 'Relative Strength Index momentum indicator', x: -6.0, y: -1.5, Z: 1.0 },
            { name: '🧠 Trend Cross Detector', desc: 'Identifies bullish/bearish crosses', x: -1.5, y: 0.8, Z: 0 },
            { name: '🧠 RSI Confirmation Filter', desc: 'Strict lock to oversold region (RSI < 30)', x: 1.5, y: -0.5, Z: 0 },
            { name: '🧠 Entry / Exit Dispatcher', desc: 'Generates buy/sell trade instructions', x: 4.0, y: 0.5, Z: 0 },
            { name: '📊 WebGL 3D Visualization', desc: 'Plotly volumetric strategy chart', x: 6.8, y: 1.5, Z: 1.0 },
            { name: '📊 Historical Backtester', desc: 'Simulates Win Rate, Drawdown & Sharpe Ratio', x: 6.8, y: 0.0, Z: 0.0 },
            { name: '📊 Performance Metrics', desc: 'Live BTC/USDT portfolio dashboard', x: 6.8, y: -1.5, Z: -1.0 }
          ],
          links: [[0, 3], [1, 3], [2, 4], [3, 4], [4, 5], [5, 6], [5, 7], [5, 8]]
        }
      };

      const config = graphConfigs[projectKey] || graphConfigs.one;
      const nodes = config.nodes;
      const links = config.links;

      // 1. Scene setup
      const scene = new THREE.Scene();
      const rect = container.getBoundingClientRect();
      const camera = new THREE.PerspectiveCamera(40, rect.width / rect.height, 0.1, 100);
      camera.position.set(0, 0, 13.5);

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(rect.width, rect.height);

      const graphGroup = new THREE.Group();
      scene.add(graphGroup);

      // 1.5. Space background starfield
      const starCount = 300;
      const starGeom = new THREE.BufferGeometry();
      const starPositions = new Float32Array(starCount * 3);

      for (let i = 0; i < starCount * 3; i += 3) {
        const radius = 10 + Math.random() * 25;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        starPositions[i] = radius * Math.sin(phi) * Math.cos(theta);
        starPositions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
        starPositions[i + 2] = radius * Math.cos(phi);
      }

      starGeom.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

      const starMat = new THREE.PointsMaterial({
        color: accentColor,
        size: 0.055,
        transparent: true,
        opacity: 0.5,
        sizeAttenuation: true
      });

      const starField = new THREE.Points(starGeom, starMat);
      scene.add(starField);

      // Light setup
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
      scene.add(ambientLight);
      const pointLight = new THREE.PointLight(accentColor, 1.8, 30);
      pointLight.position.set(0, 4, 10);
      scene.add(pointLight);

      // 2. Build Nodes (Invisible hitboxes + Glowing 3D Boxes)
      const nodeMeshes = [];
      nodes.forEach((n, idx) => {
        // Invisible hitbox for clean raycasting
        const hitGeom = new THREE.SphereGeometry(0.8, 8, 8);
        const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 });
        const hitMesh = new THREE.Mesh(hitGeom, hitMat);
        hitMesh.position.set(n.x, n.y, n.z || n.Z || 0);
        hitMesh.userData = {
          name: n.name,
          desc: n.desc,
          floatOffset: Math.random() * 100,
          originalScale: 1
        };

        // Outer glowing box outline
        const edgeGeom = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.9, 0.9, 0.9));
        const edgeMat = new THREE.LineBasicMaterial({
          color: accentColor,
          transparent: true,
          opacity: 0.75
        });
        const edgeMesh = new THREE.LineSegments(edgeGeom, edgeMat);
        hitMesh.add(edgeMesh);

        // Inner semi-transparent box faces (tinted glass look)
        const faceGeom = new THREE.BoxGeometry(0.86, 0.86, 0.86);
        const faceMat = new THREE.MeshBasicMaterial({
          color: accentColor,
          transparent: true,
          opacity: 0.2,
          side: THREE.DoubleSide
        });
        const faceMesh = new THREE.Mesh(faceGeom, faceMat);
        hitMesh.add(faceMesh);

        // Glowing core box inside
        const coreGeom = new THREE.BoxGeometry(0.32, 0.32, 0.32);
        const coreMat = new THREE.MeshBasicMaterial({
          color: accentColor,
          transparent: true,
          opacity: 0.85
        });
        const coreMesh = new THREE.Mesh(coreGeom, coreMat);
        hitMesh.add(coreMesh);

        // Save sub-mesh references on hitbox for easy animation
        hitMesh.userData.edges = edgeMesh;
        hitMesh.userData.faces = faceMesh;
        hitMesh.userData.core = coreMesh;

        graphGroup.add(hitMesh);
        nodeMeshes.push(hitMesh);
      });

      // 3. Connect Nodes with lines and flowing pulses
      const pulses = [];
      links.forEach(([startIdx, endIdx]) => {
        const startNode = nodeMeshes[startIdx];
        const endNode = nodeMeshes[endIdx];
        if (!startNode || !endNode) return;

        const start = startNode.position;
        const end = endNode.position;

        // Visual connection path
        const points = [start.clone(), end.clone()];
        const lineGeom = new THREE.BufferGeometry().setFromPoints(points);
        const lineMat = new THREE.LineBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.14
        });
        const line = new THREE.Line(lineGeom, lineMat);
        graphGroup.add(line);

        // Moving data pulse particle
        const pulseGeom = new THREE.SphereGeometry(0.08, 8, 8);
        const pulseMat = new THREE.MeshBasicMaterial({ color: accentColor });
        const pulse = new THREE.Mesh(pulseGeom, pulseMat);
        pulse.position.copy(start);
        graphGroup.add(pulse);

        pulses.push({
          mesh: pulse,
          start,
          end,
          progress: Math.random()
        });
      });

      // 4. Mouse Interactivity & Drag Rotation
      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2(-9999, -9999);
      let hoveredNode = null;

      function onMouseMove(e) {
        const r = canvas.getBoundingClientRect();
        mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      }
      container.addEventListener('mousemove', onMouseMove);

      let isDragging = false;
      let prevMouseX = 0;
      let prevMouseY = 0;

      function onMouseDown(e) {
        isDragging = true;
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
      }
      function onMouseUp() {
        isDragging = false;
      }
      function onMouseDrag(e) {
        if (!isDragging) return;
        const deltaX = e.clientX - prevMouseX;
        const deltaY = e.clientY - prevMouseY;
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;

        graphGroup.rotation.y += deltaX * 0.007;
        graphGroup.rotation.x += deltaY * 0.007;
      }
      container.addEventListener('mousedown', onMouseDown);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('mousemove', onMouseDrag);

      // Touch events for mobile support
      function onTouchStart(e) {
        if (e.touches.length === 1) {
          isDragging = true;
          prevMouseX = e.touches[0].clientX;
          prevMouseY = e.touches[0].clientY;
        }
      }
      function onTouchMove(e) {
        if (!isDragging || e.touches.length !== 1) return;
        const clientX = e.touches[0].clientX;
        const clientY = e.touches[0].clientY;
        const deltaX = clientX - prevMouseX;
        const deltaY = clientY - prevMouseY;
        prevMouseX = clientX;
        prevMouseY = clientY;

        graphGroup.rotation.y += deltaX * 0.007;
        graphGroup.rotation.x += deltaY * 0.007;
      }
      container.addEventListener('touchstart', onTouchStart, { passive: true });
      container.addEventListener('touchmove', onTouchMove, { passive: true });
      container.addEventListener('touchend', onMouseUp, { passive: true });

      // 5. Render/Animation loop
      let animId = null;
      const clock = new THREE.Clock();

      function animate() {
        animId = requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        // Rotate box nodes gently and float them
        nodeMeshes.forEach(m => {
          m.userData.edges.rotation.y += 0.012;
          m.userData.edges.rotation.x += 0.006;
          m.userData.faces.rotation.y -= 0.006;
          m.userData.faces.rotation.x -= 0.003;
          m.userData.core.rotation.y += 0.018;

          const floatAmt = Math.sin(elapsedTime * 1.5 + m.userData.floatOffset) * 0.0012;
          m.position.y += floatAmt;
        });

        // Slow automatic starfield and group rotation when user is not dragging
        starField.rotation.y += 0.0003;
        starField.rotation.x += 0.0001;
        if (!isDragging) {
          graphGroup.rotation.y += 0.0015;
          graphGroup.rotation.x += 0.0006;
        }

        // Animate connection pulses
        pulses.forEach(p => {
          p.progress += 0.0055;
          if (p.progress > 1) {
            p.progress = 0;
            p.mesh.position.copy(p.start);
          } else {
            p.mesh.position.lerpVectors(p.start, p.end, p.progress);
          }
        });

        // Hover raycasting
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(nodeMeshes);

        if (intersects.length > 0) {
          const hit = intersects[0].object;
          if (hoveredNode !== hit) {
            if (hoveredNode) {
              gsap.to(hoveredNode.scale, { x: 1, y: 1, z: 1, duration: 0.3 });
              gsap.to(hoveredNode.userData.edges.material, { opacity: 0.75, duration: 0.3 });
              gsap.to(hoveredNode.userData.faces.material, { opacity: 0.2, duration: 0.3 });
              gsap.to(hoveredNode.userData.core.material, { opacity: 0.85, duration: 0.3 });
            }
            hoveredNode = hit;
            gsap.to(hit.scale, { x: 1.25, y: 1.25, z: 1.25, duration: 0.3 });
            gsap.to(hit.userData.edges.material, { opacity: 1.0, duration: 0.3 });
            gsap.to(hit.userData.faces.material, { opacity: 0.55, duration: 0.3 });
            gsap.to(hit.userData.core.material, { opacity: 1.0, duration: 0.3 });

            tooltip.innerHTML = `<strong>${hit.userData.name}</strong><br/>${hit.userData.desc}`;
            tooltip.style.borderColor = accentColor;
            tooltip.style.color = '#fff';
          }
        } else {
          if (hoveredNode) {
            gsap.to(hoveredNode.scale, { x: 1, y: 1, z: 1, duration: 0.3 });
            gsap.to(hoveredNode.userData.edges.material, { opacity: 0.75, duration: 0.3 });
            gsap.to(hoveredNode.userData.faces.material, { opacity: 0.2, duration: 0.3 });
            gsap.to(hoveredNode.userData.core.material, { opacity: 0.85, duration: 0.3 });
            hoveredNode = null;
            tooltip.innerHTML = 'Hover over a node to inspect system layer';
            tooltip.style.borderColor = 'rgba(255, 255, 255, 0.12)';
            tooltip.style.color = 'rgba(255, 255, 255, 0.75)';
          }
        }

        renderer.render(scene, camera);
      }
      animate();

      // Handle resize and mobile camera adjustments
      const resizeObserver = new ResizeObserver(entries => {
        for (let entry of entries) {
          const w = entry.contentRect.width;
          const h = entry.contentRect.height;
          camera.aspect = w / h;

          // Adjust distance depending on container width to keep system nodes on screen
          if (w < 550) {
            camera.position.z = 17; // zoom out on smaller screens
          } else {
            camera.position.z = 13.5;
          }
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      });
      resizeObserver.observe(container);

      // Cleanup function to avoid GPU/memory leaks
      const cleanUp = () => {
        cancelAnimationFrame(animId);
        resizeObserver.disconnect();
        container.removeEventListener('mousemove', onMouseMove);
        container.removeEventListener('mousedown', onMouseDown);
        container.removeEventListener('touchstart', onTouchStart);
        container.removeEventListener('touchmove', onTouchMove);
        container.removeEventListener('touchend', onMouseUp);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('mousemove', onMouseDrag);

        scene.traverse(obj => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) {
              obj.material.forEach(m => m.dispose());
            } else {
              obj.material.dispose();
            }
          }
        });
        renderer.dispose();
      };

      activeThreeScenes.push(cleanUp);
    }

    function initCaseStudySTs() {
      const tiles = document.querySelectorAll('.cs-bento-tile');
      if (!tiles.length) return;

      /* ═══ STAGGERED TILE ENTRANCE ═══ */
      tiles.forEach((tile, i) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: tile,
            scroller: csEl,
            start: 'top 90%',
            end: 'top 40%',
            toggleActions: 'play none none none'
          }
        });

        tl.from(tile, {
          y: 60,
          autoAlpha: 0,
          filter: 'blur(6px)',
          duration: 0.9,
          ease: 'expo.out',
          delay: (i % 4) * 0.08  /* stagger within each visual row */
        });

        /* ═══ WORD-SPLIT HEADING ANIMATION ═══ */
        const heading = tile.querySelector('.cs-bento-heading');
        if (heading) {
          const wordEls = splitWords(heading);
          tl.from(wordEls, {
            y: '110%',
            opacity: 0,
            duration: 0.7,
            stagger: 0.04,
            ease: 'power3.out'
          }, 0.15);
        }

        /* ═══ METRIC COUNTER ANIMATION ═══ */
        const metric = tile.querySelector('.cs-bento-metric');
        if (metric) {
          const target = parseInt(metric.dataset.target, 10);
          const suffix = metric.dataset.suffix || '';
          const counter = { val: 0 };
          const cTween = gsap.to(counter, {
            val: target,
            duration: 1.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: tile,
              scroller: csEl,
              start: 'top 85%',
              toggleActions: 'play none none none'
            },
            onUpdate: () => {
              metric.textContent = Math.round(counter.val) + suffix;
            }
          });
          counterTweens.push(cTween);
          if (cTween.scrollTrigger) activeSTs.push(cTween.scrollTrigger);
        }

        /* ═══ TECH PILL CASCADE ═══ */
        const pills = tile.querySelectorAll('.cs-tech-pill');
        if (pills.length) {
          tl.from(pills, {
            scale: 0.8, autoAlpha: 0,
            duration: 0.4, stagger: 0.04, ease: 'back.out(1.7)'
          }, 0.3);
        }

        /* ═══ ARCH FLOW SEQUENTIAL REVEAL ═══ */
        const archGroups = tile.querySelectorAll('.cs-arch-group');
        const archArrows = tile.querySelectorAll('.cs-arch-arrow');
        if (archGroups.length) {
          tl.from(archGroups, {
            x: -40, autoAlpha: 0,
            duration: 0.6, stagger: 0.12, ease: 'power3.out'
          }, 0.25);
          tl.from(archArrows, {
            autoAlpha: 0, scale: 0,
            duration: 0.3, stagger: 0.1, ease: 'back.out(2)'
          }, 0.4);
        }

        /* ═══ FEATURE CARD CHILDREN ═══ */
        const featureIcon = tile.querySelector('.cs-feature-icon');
        if (featureIcon) {
          tl.from(featureIcon, {
            scale: 0, rotation: -20,
            duration: 0.5, ease: 'back.out(2)'
          }, 0.1);
        }

        activeSTs.push(tl.scrollTrigger);

        /* ═══ MAGNETIC 3D TILT (preserved from original) ═══ */
        const MAX_TILT = 1.5;
        const qRotX = gsap.quickTo(tile, 'rotationX', { duration: 0.4, ease: 'power2.out' });
        const qRotY = gsap.quickTo(tile, 'rotationY', { duration: 0.4, ease: 'power2.out' });

        function onTiltMove(e) {
          const rect = tile.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          qRotX(-ny * MAX_TILT);
          qRotY(nx * MAX_TILT);
          tile.style.boxShadow = `
            ${nx * 6}px ${ny * 4}px 40px rgba(255, 255, 255, .02),
            0 15px 45px rgba(0, 0, 0, .25),
            inset ${nx * 3}px ${ny * 2}px 25px rgba(255, 255, 255, .01)
          `;
        }

        function onTiltLeave() {
          qRotX(0);
          qRotY(0);
          tile.style.boxShadow = '';
        }

        tile.style.transformOrigin = 'center center';
        tile.addEventListener('mousemove', onTiltMove);
        tile.addEventListener('mouseleave', onTiltLeave);

        tiltListeners.push(
          { el: tile, event: 'mousemove', fn: onTiltMove },
          { el: tile, event: 'mouseleave', fn: onTiltLeave }
        );
      });

      // Initialize 3D architecture flows
      const containers = document.querySelectorAll('.cs-3d-arch-container');
      containers.forEach(container => {
        init3DArchitecture(container, activeProject);
      });
    }

    /* ═══════════════════════════════════════════════════════
       5. BACK BUTTON — FULL RECOVERY
       ═══════════════════════════════════════════════════════
       Re-parent the single preview card back to body.
       Reset to collapsed/hidden door-closed state. */
    csBack.addEventListener('click', e => {
      e.preventDefault();
      if (!activeProject) return;

      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';

      const key = activeProject;
      const portal = document.getElementById('portal-' + key);

      /* Kill all ScrollTriggers + tilt listeners */
      activeSTs.forEach(st => st && st.kill());
      activeSTs = [];
      tiltListeners.forEach(({ el, event, fn }) => el.removeEventListener(event, fn));
      tiltListeners = [];
      clearInterval(clockTimer);

      /* Clean up active ThreeJS scenes */
      activeThreeScenes.forEach(cleanUp => cleanUp && cleanUp());
      activeThreeScenes = [];

      /* Hide nav dock + back */
      gsap.to(navDock, {
        y: -80, autoAlpha: 0, duration: 0.35, ease: 'power2.in',
        onComplete: () => gsap.set(navDock, { visibility: 'hidden' })
      });
      gsap.to(csBack, {
        autoAlpha: 0, duration: 0.25,
        onComplete: () => gsap.set(csBack, { visibility: 'hidden' })
      });

      /* Fade out case study */
      gsap.to(csEl, {
        autoAlpha: 0, duration: 0.45, ease: 'power2.in',
        onComplete: () => {
          gsap.set(csEl, { visibility: 'hidden' });
          csEl.scrollTop = 0;

          /* Move card back to body */
          document.body.appendChild(previewCard);

          /* CRITICAL FIX: First wipe ALL inline styles set by GSAP/Flip.
             This clears GSAP's internal _gsap transform cache on the element,
             which gets corrupted by Flip.from(). Without this, the next
             hover's gsap.set(scale/y/clipPath) silently fails because GSAP
             thinks the values haven't changed. */
          gsap.killTweensOf(previewCard);
          gsap.set(previewCard, { clearProps: 'all' });

          /* Now re-apply collapsed door-closed state on the clean element.
             The element's CSS class .preview-card provides the base styles
             (position:fixed, top:50%, right:8vw, etc.) so we only need
             to set the transform/visual properties for the collapsed state. */
          gsap.set(previewCard, {
            x: 0,
            y: '-50%',
            scale: 0.55,
            clipPath: 'inset(0 100% 0 0)',
            opacity: 0,
            filter: 'blur(10px)',
            transformOrigin: 'right center'
          });

          /* Deactivate all panels */
          allPanels.forEach(p => p.classList.remove('is-active'));

          /* Clear portal */
          gsap.set(portal, { clipPath: 'circle(0% at 50% 50%)', autoAlpha: 1 });

          /* Revert word-splits and kill counter tweens */
          revertAllSplits();
          counterTweens.forEach(t => t && t.kill());
          counterTweens = [];

          /* Clear inline styles from case study content */
          document.querySelectorAll('.cs-bento-tile, .cs-bento-heading, .cs-bento-body, .cs-bento-content, .cs-bento-overline, .cs-bento-metric, .cs-tech-pill, .cs-arch-group, .cs-arch-arrow, .cs-feature-icon, .cs-tag').forEach(el => {
            gsap.set(el, { clearProps: 'all' });
          });
          gsap.set('#cs-title', { clearProps: 'all' });
          gsap.set('#cs-sub', { clearProps: 'all' });
          document.documentElement.style.removeProperty('--project-bg');
          document.documentElement.style.removeProperty('--project-glow');
          document.documentElement.style.removeProperty('--project-accent');

          activeProject = null;
        }
      });

      /* Show hub */
      gsap.set(hubEl, { visibility: 'visible' });
      gsap.to(hubEl, { autoAlpha: 1, duration: 0.5, ease: 'power2.out', delay: 0.25 });
    });

    /* ═══════════════════════════════════════════════════════
       CLOCK UTILITY
       ═══════════════════════════════════════════════════════ */
    function startClock(tz, label) {
      function tick() {
        try {
          dockClock.textContent = label + ' ' + new Date().toLocaleTimeString('en-US', {
            timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true
          });
        } catch (e) { dockClock.textContent = label; }
      }
      tick();
      clockTimer = setInterval(tick, 1000);
    }

    /* ═══════════════════════════════════════════════════════
       SHARED TRANSITIONS & PILL NAV INITIALIZATION
       ═══════════════════════════════════════════════════════ */


/* ═══════════════════════════════════════════════════════════
   5. CAPABILITIES ENGINE (capabilities.html lines 835-958)
   ═══════════════════════════════════════════════════════════ */
// Register GSAP ScrollTrigger
    

    // ═══════════════════════════════════════════════════════
    // CUSTOM CURSOR LOGIC
    // ═══════════════════════════════════════════════════════
    // Cursor handled by unified cursor engine
    
    // Add hover states to links, back button, cards, and heading
    document.querySelectorAll('.back-btn, .glass-card, .skill-btn, .main-heading').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
    });

    // ═══════════════════════════════════════════════════════
    // CURSOR-ORIGIN RADIAL TEXT SPOTLIGHT ANIMATION
    // ═══════════════════════════════════════════════════════
    const heroHeading = document.getElementById('hero-heading');
    
    heroHeading.addEventListener('pointermove', e => {
      const rect = heroHeading.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      heroHeading.style.setProperty('--tx', `${x}px`);
      heroHeading.style.setProperty('--ty', `${y}px`);
      
      if (!heroHeading.classList.contains('spotlight-active')) {
        heroHeading.classList.add('spotlight-active');
      }
    });
    
    heroHeading.addEventListener('pointerleave', () => {
      heroHeading.classList.remove('spotlight-active');
    });

    // ═══════════════════════════════════════════════════════
    // CARD-STACKING PINNED SCROLLTRIGGER ANIMATION (STATIC PAGE VIEWPORT)
    // ═══════════════════════════════════════════════════════
    const cards = gsap.utils.toArray('.cards-column .glass-card');
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    
    if (mediaQuery.matches) {
      // Pin the entire container so the viewport stays static while scrolling stacks the cards
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.capabilities-container',
          start: 'top top',
          end: '+=2500', // Scroll length to complete stacking
          pin: true,
          scrub: 1,
          anticipatePin: 1
        }
      });
      
      cards.forEach((card, index) => {
        if (index === 0) return; // Card 1 is already in position
        
        // 1. Slide card up from offscreen bottom to its offset position in the stack
        tl.fromTo(card, 
          { y: '100vh', opacity: 0, scale: 0.95 },
          { y: index * 16, opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
          `card-${index}` // Label to sync previous card depth animations
        );
        
        // 2. Animate all previous cards down in scale, opacity, and blur as this card slides in
        for (let j = 0; j < index; j++) {
          const depth = index - j;
          tl.to(cards[j], {
            scale: 1 - depth * 0.03,
            opacity: Math.max(0.2, 1 - depth * 0.18),
            filter: `blur(${depth * 1.5}px)`,
            duration: 1.2,
            ease: 'power2.out'
          }, `card-${index}`);
        }
      });
    }

    // Pointer Event Listener for Cursor-Origin Radial Fill Hover on cards and buttons
    document.querySelectorAll('.glass-card, .skill-btn').forEach(el => {
      el.addEventListener('pointermove', e => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--x', `${e.clientX - rect.left}px`);
        el.style.setProperty('--y', `${e.clientY - rect.top}px`);
      });
    });

    // ═══════════════════════════════════════════════════════
    // MAGNETIC 3D TILT (CURSOR ATTRACTION) FOR STATIC CARDS
    // ═══════════════════════════════════════════════════════
    document.querySelectorAll('.static-card').forEach(card => {
      const MAX_TILT = 1.5;
      const qRotX = gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power2.out' });
      const qRotY = gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power2.out' });

      card.addEventListener('pointermove', e => {
        const rect = card.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        
        qRotX(-ny * MAX_TILT);
        qRotY(nx * MAX_TILT);
        
        card.style.boxShadow = `
          ${nx * 6}px ${ny * 4}px 40px rgba(255, 255, 255, .02),
          0 15px 45px rgba(0, 0, 0, .25),
          inset ${nx * 3}px ${ny * 2}px 25px rgba(255, 255, 255, .01)
        `;
      });

      card.addEventListener('pointerleave', () => {
        qRotX(0);
        qRotY(0);
        card.style.boxShadow = '';
      });
    });
    /* ═══════════════════════════════════════════════════════
       SHARED TRANSITIONS & PILL NAV INITIALIZATION
       ═══════════════════════════════════════════════════════ */


/* ═══════════════════════════════════════════════════════════
   6. PROFILE ENGINE & PHYSICS (profile.html lines 941-1435)
   ═══════════════════════════════════════════════════════════ */


    /* Cursor handled by unified cursor engine */

    /* ═══════════════════════════════════════════════════════
       HERO STAIRCASE BOUNCING BALLS PHYSICS ANIMATION
       ═══════════════════════════════════════════════════════ */
    /* ═══════════════════════════════════════════════════════
       MATHEMATICAL PATH-FOLLOWING JELLY BOUNCE SYSTEM
       ═══════════════════════════════════════════════════════ */
    function animateBallAlongPath(ball, path, duration, onCompleteCallback) {
      const length = path.getTotalLength();
      gsap.set(path, { opacity: 0.85, strokeDasharray: `120, ${length}`, strokeDashoffset: 137 });
      gsap.set(ball, { opacity: 1, scale: 1, scaleX: 1, scaleY: 1 });

      const animObj = { progress: 0 };
      
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(path, { opacity: 0, duration: 0.3 });
          if (onCompleteCallback) onCompleteCallback();
        }
      });

      tl.to(animObj, {
        progress: 1,
        duration: duration,
        ease: "sine.inOut",
        onUpdate: () => {
          const p = animObj.progress;
          const point = path.getPointAtLength(p * length);
          gsap.set(ball, { x: point.x - 17, y: point.y - 17 });
          path.style.strokeDashoffset = 137 - (p * length);
        }
      }, 0);

      // Squash and stretch keyframes synced with progress duration
      tl.to(ball, {
        scaleX: 0.75,
        scaleY: 1.3,
        duration: duration * 0.3,
        ease: "power1.inOut"
      }, 0)
      .to(ball, {
        scaleX: 1.0,
        scaleY: 1.0,
        duration: duration * 0.3,
        ease: "sine.inOut"
      }, duration * 0.3)
      .to(ball, {
        scaleX: 0.7,
        scaleY: 1.35,
        duration: duration * 0.25,
        ease: "power1.in"
      }, duration * 0.6)
      .to(ball, {
        scaleX: 1.45,
        scaleY: 0.55,
        duration: duration * 0.15,
        ease: "power2.out"
      }, duration * 0.85);
    }

    function initHeroBallsAnimation() {
      const yellowBall = document.getElementById('yellowBouncingBall');
      const orangeBall = document.getElementById('orangeBouncingBall');
      const heroProfileBadge = document.getElementById('heroProfileBadge');
      const myNameText = document.getElementById('myNameText');

      if (!yellowBall || !orangeBall || !heroProfileBadge || !myNameText) return;

      const badgeRect = heroProfileBadge.getBoundingClientRect();
      const nameRect = myNameText.getBoundingClientRect();

      const scrollY = window.scrollY || window.pageYOffset;
      const scrollX = window.scrollX || window.pageXOffset;

      const badgeX = badgeRect.left + scrollX;
      const badgeY = badgeRect.top + scrollY;
      const badgeWidth = badgeRect.width;
      const badgeHeight = badgeRect.height;

      const nameX = nameRect.left + scrollX;
      const nameY = nameRect.top + scrollY;
      const nameWidth = nameRect.width;
      const nameHeight = nameRect.height;

      // Create SVG overlay for trail paths dynamically
      let svgOverlay = document.getElementById('ballTrailOverlay');
      if (!svgOverlay) {
        svgOverlay = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svgOverlay.id = 'ballTrailOverlay';
        svgOverlay.style.position = 'absolute';
        svgOverlay.style.top = '0';
        svgOverlay.style.left = '0';
        svgOverlay.style.width = '100%';
        svgOverlay.style.height = '100%';
        svgOverlay.style.pointerEvents = 'none';
        svgOverlay.style.zIndex = '999';
        svgOverlay.style.overflow = 'visible';
        document.body.appendChild(svgOverlay);
      }

      function getOrCreatePath(id) {
        let path = document.getElementById(id);
        if (!path) {
          path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.id = id;
          path.style.fill = 'none';
          path.style.stroke = '#ffffff';
          path.style.strokeWidth = '3.5px';
          path.style.strokeLinecap = 'round';
          path.style.opacity = '0';
          svgOverlay.appendChild(path);
        }
        return path;
      }

      // Yellow Ball Path (Single direct parabolic leap)
      const yStartX = 15;
      const yStartX_relative = yStartX;
      const yStartY = 120 + scrollY;
      const yEndX = badgeX + badgeWidth / 2;
      const yEndY = badgeY + badgeHeight / 2;
      const yH = 140;

      const yellowPath = getOrCreatePath('yellowTrailPath');
      const yCx = (yStartX_relative + yEndX) / 2;
      const yCy = Math.min(yStartY, yEndY) - yH;
      yellowPath.setAttribute('d', `M ${yStartX_relative} ${yStartY} Q ${yCx} ${yCy} ${yEndX} ${yEndY}`);

      // Orange Ball Path 1 (First leap to Profile Badge)
      const o1StartX = 45;
      const o1StartY = 120 + scrollY;
      const o1EndX = badgeX + badgeWidth / 2;
      const o1EndY = badgeY + badgeHeight / 2;
      const o1H = 140;

      const orangePath1 = getOrCreatePath('orangeTrailPath1');
      const o1Cx = (o1StartX + o1EndX) / 2;
      const o1Cy = Math.min(o1StartY, o1EndY) - o1H;
      orangePath1.setAttribute('d', `M ${o1StartX} ${o1StartY} Q ${o1Cx} ${o1Cy} ${o1EndX} ${o1EndY}`);

      // Orange Ball Path 2 (Second leap from Profile Badge to Name)
      const o2StartX = badgeX + badgeWidth / 2;
      const o2StartY = badgeY + badgeHeight / 2;
      const o2EndX = nameX + nameWidth / 2;
      const o2EndY = nameY + nameHeight / 2;
      const o2H = 80;

      const orangePath2 = getOrCreatePath('orangeTrailPath2');
      const o2Cx = (o2StartX + o2EndX) / 2;
      const o2Cy = Math.min(o2StartY, o2EndY) - o2H;
      orangePath2.setAttribute('d', `M ${o2StartX} ${o2StartY} Q ${o2Cx} ${o2Cy} ${o2EndX} ${o2EndY}`);

      // Run Yellow Ball Animation
      animateBallAlongPath(yellowBall, yellowPath, 0.8, () => {
        heroProfileBadge.classList.add('yellow-hero-badge');
        gsap.to(yellowBall, { scale: 0, opacity: 0, duration: 0.25 });
      });

      // Run Orange Ball Animation (Delayed by 1 second)
      gsap.delayedCall(1.0, () => {
        animateBallAlongPath(orangeBall, orangePath1, 0.8, () => {
          // Impact on Profile badge (squashes and bounces off immediately)
          animateBallAlongPath(orangeBall, orangePath2, 0.7, () => {
            myNameText.style.color = "#ff8800";
            myNameText.style.textShadow = "none";
            gsap.to(orangeBall, { scale: 0, opacity: 0, duration: 0.25 });
          });
        });
      });
    }

    /* ═══════════════════════════════════════════════════════
       MAGNETIC BADGES 3D HOVER ANIMATION (GSAP)
       ═══════════════════════════════════════════════════════ */
    document.querySelectorAll('.magnetic-badge').forEach(badge => {
      const badgeToX = gsap.quickTo(badge, "x", { duration: 0.3, ease: "power2.out" });
      const badgeToY = gsap.quickTo(badge, "y", { duration: 0.3, ease: "power2.out" });

      badge.addEventListener('mousemove', e => {
        const rect = badge.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        badgeToX(relX * 0.3);
        badgeToY(relY * 0.3);
      });

      badge.addEventListener('mouseleave', () => {
        badgeToX(0);
        badgeToY(0);
        gsap.to(cursorRing, { scale: 1.0, duration: 0.3 });
      });

      badge.addEventListener('mouseenter', () => {
        gsap.to(cursorRing, { scale: 1.5, duration: 0.3 });
      });
    });

    /* ═══════════════════════════════════════════════════════
       CURSOR-ORIGIN RADIAL TEXT SPOTLIGHT ANIMATION
       ═══════════════════════════════════════════════════════ */
    function initSpotlight() {
      const spotlightElements = document.querySelectorAll('.spotlight-text, .target-phrase');

      spotlightElements.forEach(el => {
        el.addEventListener('pointermove', e => {
          const rect = el.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          el.style.setProperty('--tx', `${x}px`);
          el.style.setProperty('--ty', `${y}px`);

          if (!el.classList.contains('spotlight-active')) {
            el.classList.add('spotlight-active');
          }
        });

        el.addEventListener('pointerleave', () => {
          el.classList.remove('spotlight-active');
        });

        el.addEventListener('mouseenter', () => gsap.to(cursorRing, { scale: 1.4, duration: 0.3 }));
        el.addEventListener('mouseleave', () => gsap.to(cursorRing, { scale: 1.0, duration: 0.3 }));
      });
    }
    initSpotlight();

    /* ═══════════════════════════════════════════════════════
       SCROLL-DRIVEN PARALLAX & ARROW ATTACK ANIMATION
       ═══════════════════════════════════════════════════════ */
    const track = document.getElementById('fullScrollTrack');

    function setupFullScroll() {
      const totalWidth = track.scrollWidth - window.innerWidth + 300;

      // Ambient 3D spins
      gsap.to('#shape1 .shape-svg', { rotation: 360, repeat: -1, duration: 8, ease: 'none' });
      gsap.to('#shape2 .shape-svg', { rotation: 360, repeat: -1, duration: 6, ease: 'none' });
      gsap.to('#shape3 .shape-svg', { rotationZ: -360, repeat: -1, duration: 5, ease: 'none' });

      // Main horizontal track scroll animation
      const mainTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#bringSection',
          start: 'top top',
          end: '+=4200',
          pin: true,
          scrub: 1.5,
          onUpdate: () => {
            checkParabolicGemArc('#group1', '#shape1', '#phrase1', 'orange', 0.82, 'up');
            checkArrowAttack('#group4', '#shape4', '#phrase4', 0.84);
            checkParabolicGemArc('#group2', '#shape2', '#phrase2', 'violet', 0.86, 'down');
            checkParabolicGemArc('#group3', '#shape3', '#phrase3', 'badge', 0.88, 'up');
          }
        }
      });

      mainTl.fromTo(track, { x: 0 }, { x: -totalWidth, ease: 'none' }, 0);
    }

    const activeGroups = {};

    /* Dedicated Straight Horizontal Arrow Attack Function for Shape 4 */
    function checkArrowAttack(groupSel, shapeSel, phraseSel, threshold) {
      const group = document.querySelector(groupSel);
      const shape = document.querySelector(shapeSel);
      const phrase = document.querySelector(phraseSel);
      if (!group || !shape || !phrase) return;

      const rect = group.getBoundingClientRect();
      const triggerX = window.innerWidth * threshold;

      if (rect.left <= triggerX && !activeGroups[groupSel]) {
        activeGroups[groupSel] = true;

        const shapeRect = shape.getBoundingClientRect();
        const phraseRect = phrase.getBoundingClientRect();
        const textCenterOffset = (phraseRect.left + phraseRect.width / 2) - (shapeRect.left + shapeRect.width / 2);

        const attackTl = gsap.timeline();

        // High-speed straight horizontal attack thrust straight into text center!
        attackTl.fromTo(shape,
          { opacity: 1, scale: 1, x: 0, y: 0 },
          { x: textCenterOffset, y: 0, duration: 0.45, ease: 'power3.in' }
        )
        // Impact attack recoil slam & highlight trigger
        .to(shape, {
          scale: 1.35,
          duration: 0.1,
          yoyo: true,
          repeat: 1,
          onComplete: () => {
            phrase.classList.add('yellow-active');
            gsap.to(shape, { scale: 0, opacity: 0, duration: 0.25, ease: 'power2.in' });
          }
        });

      } else if (rect.left > triggerX && activeGroups[groupSel]) {
        activeGroups[groupSel] = false;
        gsap.killTweensOf(shape);
        gsap.set(shape, { opacity: 1, scale: 1, x: 0, y: 0 });
        phrase.classList.remove('yellow-active');
      }
    }

    /* Parabolic Semi-Circular Arc Jump Function for Shapes 1, 2 & 3 */
    function checkParabolicGemArc(groupSel, shapeSel, phraseSel, type, threshold, arcDir = 'up') {
      const group = document.querySelector(groupSel);
      const shape = document.querySelector(shapeSel);
      const phrase = document.querySelector(phraseSel);
      if (!group || !shape || !phrase) return;

      const rect = group.getBoundingClientRect();
      const triggerX = window.innerWidth * threshold;

      if (rect.left <= triggerX && !activeGroups[groupSel]) {
        activeGroups[groupSel] = true;

        const shapeRect = shape.getBoundingClientRect();
        const phraseRect = phrase.getBoundingClientRect();
        const textCenterOffset = (phraseRect.left + phraseRect.width / 2) - (shapeRect.left + shapeRect.width / 2);
        
        const duration = 0.75;
        const targetY = arcDir === 'down' ? 140 : -140;

        // 1. Continuous smooth horizontal forward glide across phrase center
        gsap.fromTo(shape,
          { opacity: 1, scale: 1, x: 0 },
          { x: textCenterOffset, duration: duration, ease: 'sine.inOut' }
        );

        // 2. Buttery-smooth semi-circular parabolic vertical arc (sine curve)
        gsap.fromTo(shape,
          { y: 0 },
          { 
            y: targetY, 
            duration: duration * 0.5, 
            ease: 'sine.out',
            yoyo: true,
            repeat: 1,
            onComplete: () => {
              // 3. Landing impact triggers phrase highlight!
              if (type === 'orange') {
                phrase.classList.add('orange-active');
              } else if (type === 'badge') {
                phrase.classList.add('badge-active');
              } else if (type === 'violet') {
                phrase.classList.add('violet-active');
              }

              // 4. Seamless fade out upon landing!
              gsap.to(shape, { scale: 0, opacity: 0, duration: 0.3, ease: 'power2.in' });
            }
          }
        );

      } else if (rect.left > triggerX && activeGroups[groupSel]) {
        // Reset state cleanly when scrolled backward
        activeGroups[groupSel] = false;
        gsap.killTweensOf(shape);
        gsap.set(shape, { opacity: 1, scale: 1, x: 0, y: 0 });
        phrase.classList.remove('orange-active', 'yellow-active', 'badge-active', 'violet-active');
      }
    }

    /* ═══════════════════════════════════════════════════════
       STRENGTHS & INTERESTS INTERACTIVE LOGIC
       ═══════════════════════════════════════════════════════ */
    function initStrengthsInterestsInteractive() {
      // 3D Perspective Tilt & Morphing Accordion Panels
      document.querySelectorAll('.split-panel').forEach(panel => {
        panel.addEventListener('mouseenter', () => {
          panel.classList.add('hovered');
        });

        panel.addEventListener('mouseleave', () => {
          panel.classList.remove('hovered');
          gsap.to(panel, {
            rotationY: 0,
            rotationX: 0,
            duration: 0.6,
            ease: "power2.out"
          });
        });

        panel.addEventListener('mousemove', (e) => {
          if (!panel.classList.contains('hovered')) return;
          const rect = panel.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;

          const normX = (x / rect.width) - 0.5;
          const normY = (y / rect.height) - 0.5;

          gsap.to(panel, {
            rotationY: normX * 3.5, // much subtler rotation Y
            rotationX: -normY * 3.5, // much subtler rotation X
            duration: 0.25,
            ease: "power1.out",
            transformPerspective: 1000
          });
        });

        panel.addEventListener('pointermove', e => {
          const rect = panel.getBoundingClientRect();
          panel.style.setProperty('--x', `${e.clientX - rect.left}px`);
          panel.style.setProperty('--y', `${e.clientY - rect.top}px`);
        });
      });

      // Magnetic Capsule Tags
      document.querySelectorAll('.magnetic-tag').forEach(tag => {
        const tagToX = gsap.quickTo(tag, "x", { duration: 0.3, ease: "power2.out" });
        const tagToY = gsap.quickTo(tag, "y", { duration: 0.3, ease: "power2.out" });

        tag.addEventListener('mousemove', e => {
          const rect = tag.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);
          tagToX(relX * 0.2); // reduced magnetic attraction multiplier
          tagToY(relY * 0.2); // reduced magnetic attraction multiplier
        });

        tag.addEventListener('pointermove', e => {
          const rect = tag.getBoundingClientRect();
          tag.style.setProperty('--x', `${e.clientX - rect.left}px`);
          tag.style.setProperty('--y', `${e.clientY - rect.top}px`);
        });

        tag.addEventListener('mouseleave', () => {
          tagToX(0);
          tagToY(0);
          gsap.to(cursorRing, { scale: 1.0, duration: 0.3 });
        });

        tag.addEventListener('mouseenter', () => {
          gsap.to(cursorRing, { scale: 1.4, duration: 0.3 });
        });
      });

      // Staggered Entrance ScrollTrigger Animation
      gsap.from('.strengths-panel .magnetic-tag', {
        scrollTrigger: {
          trigger: '.strengths-interests-section',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        scale: 0.9,
        stagger: 0.04,
        duration: 0.7,
        ease: "back.out(1.5)"
      });

      gsap.from('.interests-panel .magnetic-tag', {
        scrollTrigger: {
          trigger: '.strengths-interests-section',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        scale: 0.9,
        stagger: 0.04,
        duration: 0.7,
        ease: "back.out(1.5)"
      });
    }

    /* ═══════════════════════════════════════════════════════
       SHARED TRANSITIONS & PILL NAV INITIALIZATION
       ═══════════════════════════════════════════════════════ */


/* ═══════════════════════════════════════════════════════════
   7. SPA ROUTER & 5-COLUMN WIPE TRANSITION CONTROLLER
   ═══════════════════════════════════════════════════════════ */
const pillNav = document.getElementById("pill-nav") || document.querySelector(".pill-nav");
const pillIndicator = document.getElementById("pill-indicator") || document.querySelector(".pill-indicator");
const pillLinks = [...document.querySelectorAll(".pill-nav a")];
const transitionEl = document.getElementById("transition") || document.querySelector(".transition");

function movePillIndicator(link) {
  if (!link || !pillNav || !pillIndicator) return;
  const navRect = pillNav.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  pillNav.style.setProperty("--px", `${linkRect.left - navRect.left - 4}px`);
  pillNav.style.setProperty("--pw", `${linkRect.width}px`);
}

function setActiveNavLink(viewKey) {
  pillLinks.forEach(link => {
    const target = link.dataset.view || link.dataset.nav;
    const match = (target === viewKey) || (viewKey === "home" && (target === "top" || target === "home"));
    link.classList.toggle("is-active", match);
    if (match) movePillIndicator(link);
  });
}

let isNavigating = false;

function navigateTo(targetView) {
  if (targetView === "contact") {
    const activeView = document.querySelector(".portfolio-view.active") || document.querySelector(".portfolio-view.is-active");
    const contactEl = activeView ? activeView.querySelector("#contact") : document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
    return;
  }

  const viewMap = {
    top: "view-home",
    home: "view-home",
    projects: "view-projects",
    capabilities: "view-capabilities",
    profile: "view-profile"
  };

  const targetId = viewMap[targetView] || targetView;
  const targetEl = document.getElementById(targetId);
  if (!targetEl || isNavigating) return;

  // Don't re-navigate if already on this view
  if (targetEl.classList.contains("active") && targetEl.classList.contains("is-active")) return;
  isNavigating = true;

  // 1. Trigger 5-Column Wipe Exit Transition Sweep
  if (transitionEl) {
    transitionEl.classList.remove("reveal");
    transitionEl.classList.add("exit");
  }

  setTimeout(() => {
    // 2. Hide previous view and show target view
    document.querySelectorAll(".portfolio-view").forEach(v => {
      v.classList.remove("active");
      v.classList.remove("is-active");
    });

    targetEl.classList.add("active");
    targetEl.classList.add("is-active");

    // 3. Switch Body Class
    const bodyClassMap = {
      "view-home": "view-home",
      "view-projects": "view-projects",
      "view-capabilities": "view-capabilities",
      "view-profile": "view-profile"
    };
    document.body.className = bodyClassMap[targetId] || "view-home";

    // 4. Update Pill Nav
    setActiveNavLink(targetView === "top" ? "home" : targetView);

    // 5. Reset Scroll
    window.scrollTo(0, 0);

    // 6. View-Specific Activation
    if (targetId === "view-profile") {
      setTimeout(() => {
        initHeroBallsAnimation();
      }, 300);
    } else if (targetId === "view-projects") {
      revealHub();
    }

    // 7. Refresh ScrollTrigger
    if (typeof ScrollTrigger !== "undefined") {
      ScrollTrigger.refresh();
    }

    // 8. Trigger Wipe Reveal Sweep
    if (transitionEl) {
      transitionEl.classList.remove("exit");
      transitionEl.classList.add("reveal");
      setTimeout(() => {
        transitionEl.classList.remove("reveal");
        isNavigating = false;
      }, 1200);
    } else {
      isNavigating = false;
    }
  }, 450);
}

// Bind navigation clicks
document.querySelectorAll(".pill-nav a, a.brand, .back-btn, [data-nav]").forEach(link => {
  link.addEventListener("click", (e) => {
    const nav = link.dataset.view || link.dataset.nav;
    const href = link.getAttribute("href");

    if (nav) {
      e.preventDefault();
      navigateTo(nav);
      return;
    }

    if (href && href.startsWith("#")) {
      const target = href.replace("#", "");
      if (target === "top") {
        e.preventDefault();
        navigateTo("home");
      } else if (target === "contact") {
        e.preventDefault();
        navigateTo("contact");
      } else if (target === "projects" || target === "capabilities" || target === "profile") {
        e.preventDefault();
        navigateTo(target);
      }
    }
  });
});

// Capabilities back button handler
document.querySelectorAll("#view-capabilities .back-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo("home");
  });
});

// Initialize Pill Nav on load
setTimeout(() => {
  const activeLink = document.querySelector(".pill-nav a.is-active");
  if (activeLink) movePillIndicator(activeLink);
}, 100);

window.addEventListener("resize", () => {
  const activeLink = document.querySelector(".pill-nav a.is-active");
  if (activeLink) movePillIndicator(activeLink);
});

// Global load event initializer
window.addEventListener("load", () => {
  // Reveal hub for projects
  revealHub();

  // Setup profile scroll
  setupFullScroll();

  // Setup profile interactive panels
  initStrengthsInterestsInteractive();

  // Setup profile spotlight
  initSpotlight();

  // Initialize clock updater
  setInterval(updateTime, 1000);

  // Position pill nav indicator
  const activeLink = document.querySelector(".pill-nav a.is-active");
  if (activeLink) movePillIndicator(activeLink);
});
