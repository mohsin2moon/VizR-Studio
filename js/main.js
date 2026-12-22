/* ==========================================================================
   VIZR STUDIO — main.js
   --------------------------------------------------------------------------
   EDIT YOUR CONTENT HERE. You should not need to touch anything below the
   line that says "DO NOT EDIT BELOW THIS LINE" unless you want to change
   how the site behaves.
   ========================================================================== */

/* 1. STUDIO / CONTACT INFO ------------------------------------------------- */
const siteConfig = {
  studioName: "VizR Studio",
  founder: "Mahmud Mohsin",
  email: "hello@vizr.studio",
  location: "Bangladesh",
  availability: "Working Worldwide",
  // WhatsApp: international format, digits only (country code, no leading 0/+,
  // no spaces or dashes) — e.g. 8801980872856. Shown on the contact card.
  whatsapp: "8801980872856",
  // Telegram: your @handle (no leading @). Used for the t.me link + card.
  telegram: "VizR_Studio",
};

/* 2. PROJECTS ---------------------------------------------------------------
   Add, remove or reorder entries freely — the grid updates automatically.
   Position in this list controls tile size in the editorial layout
   (1st = tall, 2nd/3rd = wide, 4th–6th = portrait, 7th = full-width 21:9
   cinematic), matching the tile sizes in css/style.css (.p-01 .. .p-07).
------------------------------------------------------------------------- */
const projectsData = [
  {
    number: "01",
    name: "Residence No. 01",
    category: "Urban Residence",
    image: "assets/images/3D Exterior Rendering.jpg",
    alt: "3D exterior rendering of Residence No. 01 — a photorealistic contemporary villa by VizR Studio",
  },
  {
    number: "02",
    name: "Courtyard House",
    category: "Residential",
    image: "assets/images/Residential Architectural Visualization.jpg",
    alt: "Courtyard House — residential architectural visualization by VizR Studio",
  },
  {
    number: "03",
    name: "Contemporary Villa",
    category: "Residential",
    image: "assets/images/Exterior Visualization.jpg",
    alt: "Contemporary Villa — 3D exterior visualization of residential architecture",
  },
  {
    number: "04",
    name: "Luxury Interior",
    category: "Interior",
    image: "assets/images/3D Interior Rendering.jpg",
    alt: "Luxury Interior — photorealistic interior visualization render",
  },
  {
    number: "05",
    name: "Residential Building",
    category: "Residential",
    image: "assets/images/3D Architectural Rendering.jpg",
    alt: "Residential Building — 3D exterior architectural rendering",
  },
  {
    number: "06",
    name: "Commercial Architecture",
    category: "Commercial",
    image: "assets/images/Commercial Architectural Visualization.jpg",
    alt: "Commercial Architecture — commercial architectural visualization",
  },
  {
    number: "07",
    name: "Skyline Panorama",
    category: "Cinematic",
    image: "assets/images/Real Estate 3D Visualization.jpg",
    alt: "Skyline Panorama — cinematic architectural visualization",
  },
];

/* 3. HERO STATISTICS ----------------------------------------------------
   The numbers shown in the hero stats panel (both of its states).
   Suffixes (+ / %) are appended automatically as each value counts up.
------------------------------------------------------------------------- */
const statsData = {
  projects: 120, // Projects Completed
  satisfaction: 98, // Client Satisfaction
  years: 8, // Years of Experience
  ai: 25, // AI Assist
};

/* ==========================================================================
   DO NOT EDIT BELOW THIS LINE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  renderProjects();
  bindStats();
  initStatsMorph();
  initNavScrollState();
  initMobileMenu();
  initScrollSpy();
  initScrollReveal();
  initContactForm();
  initProcessVideo();
  initProcessStory();
  initCustomCursor();
  initHeroVideo();
  initReelPlayer();
  initYtFacade();
  document.getElementById("footer-year").textContent = new Date().getFullYear();
  initHeroProcess();
  initHeroMarquee();
  initHeroParallax();
  initMagneticCta();
  initBeforeAfter();
  initInteriorRooms();
});

/* -------- config text injection -------- */
function applySiteConfig() {
  const founderEl = document.getElementById("founder-name");
  if (founderEl) founderEl.textContent = siteConfig.founder;

  const emailEl = document.getElementById("contact-email");
  if (emailEl) {
    emailEl.textContent = siteConfig.email;
    emailEl.setAttribute("href", `mailto:${siteConfig.email}`);
  }

  const ctaEl = document.getElementById("contact-cta");
  if (ctaEl) ctaEl.setAttribute("href", `mailto:${siteConfig.email}`);

  const waLinkEl = document.getElementById("wa-link");
  if (waLinkEl && siteConfig.whatsapp) {
    waLinkEl.setAttribute("href", `https://wa.me/${siteConfig.whatsapp}`);
  }
  const waTextEl = document.getElementById("wa-text");
  if (waTextEl) waTextEl.textContent = "+" + siteConfig.whatsapp;

  const tgLinkEl = document.getElementById("tg-link");
  if (tgLinkEl && siteConfig.telegram) {
    tgLinkEl.setAttribute("href", `https://t.me/${siteConfig.telegram}`);
  }
  const tgTextEl = document.getElementById("tg-text");
  if (tgTextEl) tgTextEl.textContent = "@" + siteConfig.telegram;
}

/* -------- contact form: compose a pre-filled email --------
   The site is static (no backend), so "Send Message" opens the visitor's email
   app with a ready-to-send message. Swap the mailto below for a POST to a form
   service (Formspree, Netlify, etc.) once a real endpoint exists. */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const submit = () => {
    const name = (form.elements["name"] || {}).value || "";
    const email = (form.elements["email"] || {}).value || "";
    const projectType = (form.elements["project_type"] || {}).value || "";
    const budget = (form.elements["budget"] || {}).value || "";
    const details = (form.elements["details"] || {}).value || "";

    const subject = `Project enquiry${projectType ? " — " + projectType : ""}${name ? " — " + name : ""}`;
    const bodyLines = [
      "Name: " + (name || "—"),
      "Email: " + (email || "—"),
      "Project Type: " + (projectType || "—"),
      "Budget: " + (budget || "—"),
      "",
      details || "",
    ];
    const url = "mailto:" + siteConfig.email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(bodyLines.join("\n"));

    window.location.href = url;
    form.reset();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    submit();
  });
}

/* -------- projects grid -------- */
function renderProjects() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;

  const arrowSVG =
    '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M3.5 12.5l9-9M5 3.5h7.5V11" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  grid.innerHTML = projectsData
    .map((p, i) => {
      const spanClass = i === 6 ? "p-07" : `p-0${(i % 6) + 1}`; // 7th slot = full-width 21:9 cinematic banner
      return `
      <article class="project-card ${spanClass}" data-cursor="view">
        <a href="#work" aria-label="${escapeHTML(p.name)} — ${escapeHTML(p.category)}">
          <div class="frame">
            <img src="${p.image}" alt="${escapeHTML(p.alt)}" loading="lazy" decoding="async">
          </div>
          <div class="project-meta-top">
            <span>${p.number}</span>
            <span>${escapeHTML(p.category)}</span>
          </div>
          <div class="overlay">
            <div class="project-info">
              <span class="project-category">${escapeHTML(p.category)}</span>
              <div class="project-title-row">
                <span class="project-name">${escapeHTML(p.name)}</span>
                <span class="project-arrow">${arrowSVG}</span>
              </div>
            </div>
          </div>
        </a>
      </article>`;
    })
    .join("");
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* -------- stats: bind data, count-up, and state A -> B morph --------
   The panel has two stacked states. State A (three blocks) counts up on
   load, then after a beat the whole card morphs to state B (ring + bars),
   whose ring/bars animate in. On narrow screens or with reduced motion we
   stay on a single static state. */
const STAT_SUFFIX = { projects: "+", satisfaction: "%", years: "+", ai: "%" };

function bindStats() {
  const scope = document.querySelector(".hero-stats") || document;
  scope.querySelectorAll(".cnt").forEach((el) => {
    const k = el.dataset.stat;
    if (k in statsData) el.textContent = String(statsData[k]);
  });
}

/* Count the elements in `els` from 0 to their statsData value. */
function countUp(els, { duration = 1600, stagger = 0, baseDelay = 0 } = {}) {
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const items = els.map((el, i) => ({
    el,
    target: statsData[el.dataset.stat] || 0,
    suffix: STAT_SUFFIX[el.dataset.stat] || "",
    delay: baseDelay + i * stagger,
  }));
  if (!items.length) return;
  const start = performance.now();
  const tick = (now) => {
    let done = true;
    items.forEach((it) => {
      const t = (now - start - it.delay) / duration;
      if (t < 0) {
        it.el.textContent = "0" + it.suffix;
      } else {
        it.el.textContent =
          Math.round(easeOutCubic(Math.min(t, 1)) * it.target) + it.suffix;
      }
      if (t < 1) done = false;
    });
    if (!done) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initStatsMorph() {
  const panel = document.querySelector(".hero-stats");
  if (!panel) return;

  const a = panel.querySelector(".stats-a");
  const b = panel.querySelector(".stats-b");
  if (!a || !b) return;

  const aEls = Array.from(a.querySelectorAll(".cnt"));
  const bEls = Array.from(b.querySelectorAll(".cnt"));
  const ring = b.querySelector(".ring-fill");
  const fills = Array.from(b.querySelectorAll(".stat-bar-fill"));
  const ringEl = b.querySelector(".ring-number");
  const duoEls = Array.from(b.querySelectorAll(".stats-2col .cnt"));
  const barEls = Array.from(b.querySelectorAll(".stat-bar-value"));

  const prefersReduced =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // The A -> B morph only happens in the narrow vertical sidebar. On wide /
  // mobile layouts state B is hidden and we stay on state A.
  const willMorph = panel.clientWidth <= 300;

  const start = () => {
    if (prefersReduced) {
      // No motion: if we'd morph, land on state B fully drawn; else keep A.
      if (willMorph) {
        bEls.forEach(
          (el) => (el.textContent =
            (statsData[el.dataset.stat] || 0) + (STAT_SUFFIX[el.dataset.stat] || ""))
        );
        if (ring)
          ring.style.strokeDashoffset = String(263.9 * (1 - statsData.satisfaction / 100));
        fills.forEach(
          (f) => (f.style.width = (statsData[f.dataset.stat] || 0) + "%")
        );
        panel.classList.add("is-morphed");
      }
      return;
    }

    // 1. state A always counts up
    countUp(aEls, { stagger: 150 });

    if (!willMorph) return; // mobile / wide: stay on state A

    // 2. morph to state B after a beat
    setTimeout(() => {
      panel.classList.add("is-morphed");
      if (ring) {
        // ring stops just short of full so it reads as 98%, not 100%
        const RING_C = 263.9;
        const RING_PCT = statsData.satisfaction / 100;
        ring.style.transition = "stroke-dashoffset 1.2s cubic-bezier(.22,.61,.36,1) .25s";
        ring.style.strokeDashoffset = String(RING_C * (1 - RING_PCT));
      }
      fills.forEach((f, i) => {
        const pct = statsData[f.dataset.stat] || 0;
        f.style.transitionDelay = 0.2 + i * 0.12 + "s";
        f.style.width = pct + "%";
      });
      // 3. count state B
      if (ringEl) countUp([ringEl], { duration: 1400, baseDelay: 500 });
      countUp(duoEls, { duration: 1100, stagger: 120, baseDelay: 750 });
      countUp(barEls, { duration: 1100, stagger: 150, baseDelay: 950 });
    }, 1500);
  };

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            start();
            obs.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    obs.observe(panel);
  } else {
    start();
  }
}

/* -------- nav scroll state -------- */
function initNavScrollState() {
  const nav = document.getElementById("site-nav");
  if (!nav) return;
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* -------- scrollspy: highlight the nav link for the section in view -------- */
function initScrollSpy() {
  const sectionIds = ["work", "services", "process", "about"];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if (!sections.length) return;

  const linksFor = (id) => document.querySelectorAll(`a[href="#${id}"]`);

  const setActive = (id) => {
    sectionIds.forEach((sid) => {
      linksFor(sid).forEach((link) => link.classList.toggle("is-active", sid === id));
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* -------- mobile menu -------- */
function initMobileMenu() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  const closeMenu = () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
  };

  const openMenu = () => {
    menu.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    document.body.style.overflow = "hidden";
  };

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.contains("is-open");
    isOpen ? closeMenu() : openMenu();
  });

  menu.querySelectorAll("[data-menu-link]").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}

/* -------- scroll reveal -------- */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* -------- embers: warm sparks that float UP off a card's top edge and drift away --------
   "Light leaving the card" while it's lit. Self-cleaning (removed on animationend).
   Shared by the hero comet and the process story so they read identically. */
function spawnEmbers(card) {
  const count = 4 + Math.floor(Math.random() * 3); // 4-6
  for (let e = 0; e < count; e++) {
    const em = document.createElement("span");
    em.className = "ember";
    em.style.left = (15 + Math.random() * 70) + "%"; // spread across the top edge
    em.style.setProperty("--ember-dx", (Math.random() * 2 - 1) * 24 + "px"); // sideways drift
    em.style.setProperty("--ember-dy", -(40 + Math.random() * 70) + "px"); // rise 40-110px
    em.style.setProperty("--ember-dur", 950 + Math.round(Math.random() * 500) + "ms");
    const kill = () => { em.remove(); em.removeEventListener("animationend", kill); };
    em.addEventListener("animationend", kill);
    setTimeout(kill, 1800); // safety net if animationend is skipped
    card.appendChild(em);
  }
}

/* -------- process story: background video scrubs in sync with the scroll --------
   The video's currentTime is driven by scroll position (not play/pause), so
   scrolling down advances it and scrolling up rewinds it — fully reversible.
   Under prefers-reduced-motion it stays paused at the start. */
function initProcessVideo() {
  const section = document.querySelector(".process-story");
  const video = section && section.querySelector(".process-video");
  if (!section || !video) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    video.pause();
    return;
  }
  video.pause(); // start paused; currentTime is scrubbed, never auto-played

  const stage = section.querySelector(".process-stage");
  let rafId = 0;
  // Max seconds of video to move per frame, and the fraction of the
  // remaining gap closed each frame. The cap keeps fast scrolls from
  // teleporting; the ease keeps small gaps snappy. With a dense keyframe
  // GOP in the asset (keyframe every 0.5s), seeks are cheap enough to run
  // every frame without the decoder thrashing.
  const MAX_STEP = 0.3;
  const EASE = 0.3;

  const tick = () => {
    rafId = 0;
    if (!video.duration) return; // metadata not ready yet
    // Never write currentTime while a seek is still decoding: an interrupted
    // seek makes the decoder throw away its work and the frame lands late,
    // which reads as jumping. Retry next frame instead of waiting on the
    // seeked event, so a slow decode costs one frame instead of a stall.
    if (video.seeking) {
      rafId = requestAnimationFrame(tick);
      return;
    }
    // Fresh geometry every tick: content above the section can shift layout
    // after init (images/fonts finishing load), and a stale sectionTop parks
    // the footage at the wrong frame for the current scroll position.
    const secTop = section.getBoundingClientRect().top + window.scrollY;
    const run = Math.max(1, section.offsetHeight - (stage ? stage.offsetHeight : 0));
    let p = (window.scrollY - secTop) / run;
    if (p < 0) p = 0; else if (p > 1) p = 1;
    const t = p * video.duration;
    const cur = video.currentTime;
    if (Math.abs(t - cur) < 0.02) return; // caught up — loop stops
    // Ease toward the target, capped at MAX_STEP: down plays forward, up
    // rewinds.
    const step = Math.max(-MAX_STEP, Math.min(MAX_STEP, (t - cur) * EASE));
    video.currentTime = cur + step;
    if (Math.abs(t - (cur + step)) > 0.01) rafId = requestAnimationFrame(tick);
  };

  video.addEventListener("seeked", () => {
    if (rafId === 0) onScroll(); // this seek finished — keep catching up
  });

  const onScroll = () => {
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  tick();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  video.addEventListener("loadedmetadata", onScroll);
}

/* -------- process story: scroll-driven comet that lights each card as it passes --------
   The stage is pinned (position: sticky) in a 300svh runway. A vertical scroll
   drives the comet left→right across the card row; the card under the comet
   gets .is-active (glow + rings + embers), then deactivates as the comet moves
   on. Reuses the hero comet's curve bob, gradient tail and card-lighting. Under
   prefers-reduced-motion the section unpins, the comet is hidden and the first
   card stays lit. */
function initProcessStory() {
  const section = document.querySelector(".process-story");
  const stage = section && section.querySelector(".process-stage");
  const wave = stage && stage.querySelector(".process-wave");
  const comet = wave && wave.querySelector(".process-comet");
  const strip = stage && stage.querySelector(".process-strip");
  if (!section || !stage || !wave || !comet || !strip) return;

  const cards = Array.from(strip.querySelectorAll(".process-card"));
  if (!cards.length) return;

  const path = wave.querySelector(".process-wave-path");
  const tailSvg = wave.querySelector(".comet-tail");
  const tailPath = wave.querySelector(".comet-tail-path");
  const tailGrad = wave.querySelector("linearGradient");
  if (!path || typeof path.getTotalLength !== "function") return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    section.classList.add("is-reduced");
    cards[0].classList.add("is-active");
    comet.style.display = "none";
    if (tailSvg) tailSvg.style.display = "none";
    return;
  }

  let waveWidth = 1;
  let waveHeight = wave.clientHeight || 220;
  let shiftMax = 0;
  let shiftStart = 0;
  let shiftEnd = 1;
  let travel = 1;
  let bounds = [];
  let prevActive = -1;
  let rafId = 0;
  let cometX = -80;
  const TAIL_LEN = 420; // tail length in viewBox units

  const svgEl = wave.querySelector("svg");
  let VB_W = 1200, VB_H = 60;
  if (svgEl && svgEl.viewBoxBaseVal) {
    VB_W = svgEl.viewBoxBaseVal.width || VB_W;
    VB_H = svgEl.viewBoxBaseVal.height || VB_H;
  }

  // Sample the real curve once so the comet rides it exactly (viewBox units).
  const lutX = [], lutY = [];
  const total = path.getTotalLength();
  const N = 600;
  for (let i = 0; i <= N; i++) {
    const p = path.getPointAtLength((total * i) / N);
    lutX.push(p.x);
    lutY.push(p.y);
  }

  const positionTail = () => {
    if (!tailGrad) return;
    const headVB = (cometX / waveWidth) * VB_W;
    tailGrad.setAttribute("x1", headVB - TAIL_LEN);
    tailGrad.setAttribute("x2", headVB);
  };

  const measure = () => {
    waveWidth = Math.max(1, wave.clientWidth);
    waveHeight = wave.clientHeight || 220;
    // Stroke is in viewBox units; scale it so the tail stays a constant 4px.
    if (tailPath) tailPath.style.strokeWidth = (4 * VB_H / waveHeight) + "px";
    // Card bands relative to the strip's left (== the wave's left). Use
    // offsetLeft/offsetWidth — unlike getBoundingClientRect they ignore the
    // strip's transform, so this stays correct even while the strip is slid.
    bounds = cards.map((card) => {
      const left = card.offsetLeft;
      return { left, right: left + card.offsetWidth };
    });
    // Max horizontal slide: just enough to bring the last card (minus the
    // strip's right padding) into view, so the final card lands near center
    // as the comet finishes its sweep.
    const last = cards[cards.length - 1];
    shiftMax = Math.max(0, (last.offsetLeft + last.offsetWidth) - (waveWidth - 5 * window.innerWidth / 100));
    // The comet flies off-screen right as the section ends (so it doesn't stop
    // at the edge). Cards stay in sync: their start/end are computed from this
    // same travel value.
    travel = waveWidth + 360;
    const pAt = (x) => Math.min(1, Math.max(0, (x + 67) / travel));
    // Slide starts when the comet touches card 1's left edge, and ends when the
    // comet reaches the last card's fully-slid (final) right edge — after that
    // the strip holds. (comet center at progress p is -67 + p * travel.)
    shiftStart = pAt(bounds[0].left);
    shiftEnd = pAt((last.offsetLeft + last.offsetWidth) - shiftMax);
  };

  const applyActive = (i) => {
    if (i === prevActive) return;
    cards.forEach((card, idx) => {
      const active = idx === i;
      card.classList.toggle("is-active", active);
      if (!active) card.querySelectorAll(".ember").forEach((em) => em.remove());
    });
    prevActive = i;
    if (i >= 0) spawnEmbers(cards[i]);
  };

  const curveYAt = (pxX) => {
    if (!lutX.length) return 0;
    const vx = (pxX / waveWidth) * VB_W;
    let lo = 0, hi = lutX.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (lutX[mid] < vx) lo = mid + 1; else hi = mid;
    }
    if (lo > 0 && Math.abs(lutX[lo - 1] - vx) <= Math.abs(lutX[lo] - vx)) lo--;
    return (lutY[lo] / VB_H) * waveHeight; // wave px from wave top
  };

  const update = () => {
    // Fresh section geometry every frame (same reason as initProcessVideo):
    // layout above this section can shift after init, and a stale sectionTop
    // leaves the comet and cards out of sync with the scroll.
    const secTop = section.getBoundingClientRect().top + window.scrollY;
    const run = Math.max(1, section.offsetHeight - stage.offsetHeight);
    // Raw progress keeps growing as the section unpins and scrolls up (p > 1),
    // so the comet keeps flying right even as "From Drawing to Image" moves up
    // and off-screen. p is the clamped 0..1 value the cards use to settle.
    const pRaw = (window.scrollY - secTop) / run;
    let p = pRaw < 0 ? 0 : (pRaw > 1 ? 1 : pRaw);
    cometX = -80 + pRaw * travel; // comet ignores the clamp: always keeps moving right
    // The strip only slides while the comet is between the first and last card:
    // before the comet touches card 1 (p < shiftStart) and after it clears the
    // last card (p > shiftEnd) it stays put. Map that window to 0→1.
    const span = shiftEnd - shiftStart;
    let sp = span > 0 ? (p - shiftStart) / span : (p >= shiftEnd ? 1 : 0);
    if (sp < 0) sp = 0; else if (sp > 1) sp = 1;
    const shift = sp * shiftMax;
    strip.style.transform = `translateX(${(-shift).toFixed(1)}px)`;

    // The cards travel with the strip (-shift), so compare the comet's screen-x
    // to each card's *current* position, not its resting one.
    const center = cometX + 13; // half the 26px comet
    let i = -1;
    for (let idx = 0; idx < bounds.length; idx++) {
      const left = bounds[idx].left - shift;
      if (center >= left && center < left + (bounds[idx].right - bounds[idx].left)) { i = idx; break; }
    }
    applyActive(i);

    const dy = curveYAt(cometX) - waveHeight / 2;
    comet.style.transform = `translate(${cometX}px, ${dy}px)`;
    positionTail();
  };

  const onScroll = () => {
    if (!rafId) rafId = requestAnimationFrame(() => { rafId = 0; update(); });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => { measure(); update(); }, { passive: true });

  measure();
  update();
}

/* -------- hero process: comet that lights each card as it passes --------
   A comet rides the wavy energy line via requestAnimationFrame. Its center
   is compared to each card's band, so the card under the comet gets
   .is-active (glow) — the highlight travels across the cards in lockstep
   with the light. Pauses while the row is hovered. Under
   prefers-reduced-motion the first step stays lit and the comet is hidden. */
function initHeroProcess() {
  const row = document.querySelector(".process-row");
  if (!row) return;
  // Scope to the hero row only — the process story has its own .process-card
  // elements further down the page that must not light up with this comet.
  let cards = Array.from(row.querySelectorAll(".process-card"));
  if (!cards.length) return;

  const wave = row.querySelector(".process-wave");
  const comet = row.querySelector(".process-comet");
  if (!wave || !comet) return;

  const tailSvg = wave.querySelector(".comet-tail");
  const tailPath = wave.querySelector(".comet-tail-path");
  const tailGrad = wave.querySelector("#comet-tail-grad");

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    cards[0].classList.add("is-active");
    comet.style.display = "none";
    if (tailSvg) tailSvg.style.display = "none";
    return;
  }

  let bounds = [];
  let waveWidth = 1;
  let waveHeight = wave.clientHeight || 34;
  let cometX = -80;
  let prevActive = -1;
  let slowUntil = 0; // performance.now() at which the current card's slow-mo ends
  let lastCard = -1; // last card index, to detect entries for the slow-mo timer
  let rafId = 0;
  let paused = false;
  const DURATION = 240; // frames for a full sweep at cruising speed (~4s)
  const SLOW_FACTOR = 0.16; // speed fraction while inside the slow-mo window
  const SLOW_MS = 2000; // how long the slow-mo window lasts after entering a card
  const TAIL_LEN = 420; // tail length in viewBox units

  // Sample the real curve once so the comet rides it exactly (independent of
  // the specific path shape). Stored in viewBox units, sorted by x (the path
  // is monotonic left-to-right).
  const path = wave.querySelector(".process-wave-path");
  const svgEl = wave.querySelector("svg");
  let VB_W = 1200, VB_H = 60;
  if (svgEl && svgEl.viewBoxBaseVal) {
    VB_W = svgEl.viewBoxBaseVal.width || VB_W;
    VB_H = svgEl.viewBoxBaseVal.height || VB_H;
  }
  const lutX = [], lutY = [];
  const buildLut = () => {
    if (!path || typeof path.getTotalLength !== "function") return;
    const total = path.getTotalLength();
    const N = 600;
    for (let i = 0; i <= N; i++) {
      const p = path.getPointAtLength((total * i) / N);
      lutX.push(p.x);
      lutY.push(p.y);
    }
  };
  buildLut();

  // Position the tail gradient each frame. The comet moves right, so its trail
  // streams left (behind it). The offset-0.948 stop is the bright head (it lands
  // just behind headVB so it tucks under the comet), and the offset-1 stop — the
  // front end of the trail — lands exactly on headVB so nothing shows ahead.
  // userSpaceOnUse = viewBox units.
  const positionTail = () => {
    if (!tailGrad) return;
    const headVB = (cometX / waveWidth) * VB_W;
    tailGrad.setAttribute("x1", headVB - TAIL_LEN);
    // The comet's center is at cometX (= headVB). The comet travels right, so its
    // trail must stream left. Land the gradient's offset-1 stop (the front end of
    // the trail) exactly at headVB, so no part of it pokes ahead of the head.
    tailGrad.setAttribute("x2", headVB);
  };

  const measureBounds = () => {
    const rowLeft = row.getBoundingClientRect().left;
    bounds = cards.map((card) => {
      const r = card.getBoundingClientRect();
      const left = r.left - rowLeft;
      return { left, right: left + r.width };
    });
  };

  const measure = () => {
    waveWidth = Math.max(1, row.clientWidth);
    waveHeight = wave.clientHeight || 34;
    // Keep the tail a constant 4px (thinner than the orb) regardless of the
    // stretched viewBox: stroke is in viewBox units, so scale it down.
    if (tailPath) tailPath.style.strokeWidth = (4 * VB_H / waveHeight) + "px";
    measureBounds();
  };

  const applyActive = (i) => {
    if (i === prevActive) return;
    cards.forEach((card, idx) => {
      const active = idx === i;
      card.classList.toggle("is-active", active);
      if (!active) card.querySelectorAll(".ember").forEach((em) => em.remove());
    });
    prevActive = i;
    if (i >= 0) spawnEmbers(cards[i]);
  };

  const curveYAt = (pxX) => {
    if (!lutX.length) return 0;
    const vx = (pxX / waveWidth) * VB_W;
    let lo = 0, hi = lutX.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (lutX[mid] < vx) lo = mid + 1; else hi = mid;
    }
    if (lo > 0 && Math.abs(lutX[lo - 1] - vx) <= Math.abs(lutX[lo] - vx)) lo--;
    return (lutY[lo] / VB_H) * waveHeight; // wave px from wave top
  };

  const tick = () => {
    // While the marquee drifts the cards, both the card set (the track is
    // duplicated for a seamless loop) and their on-screen bands change every
    // frame, so re-read them here to keep the lighting in sync.
    if (row.classList.contains("is-marquee")) {
      cards = Array.from(row.querySelectorAll(".process-card"));
      measureBounds();
    }
    // Constant cruising speed, no wobble. Entering a card starts a SLOW_MS
    // window: the comet eases to SLOW_FACTOR for 2s so the text is readable,
    // then resumes cruising even if it's still over the card.
    const center = cometX + 13; // half the 26px comet
    let i = -1;
    for (let idx = 0; idx < bounds.length; idx++) {
      if (center >= bounds[idx].left && center < bounds[idx].right) { i = idx; break; }
    }
    applyActive(i);
    if (i !== lastCard && i >= 0) slowUntil = performance.now() + SLOW_MS; // new card
    lastCard = i;

    const now = performance.now();
    const base = (waveWidth + 80) / DURATION;
    const speed = base * (now < slowUntil ? SLOW_FACTOR : 1);
    cometX += speed;
    // Keep traveling right until the WHOLE trail has cleared the right edge, not
    // just the orb: the trail is TAIL_LEN viewBox units = TAIL_LEN/VB_W of the
    // row width behind the head, so wrap only once that far end is past the edge.
    // The orb exits first, the tail streams off last — no mid-screen snap.
    if (cometX > waveWidth * (1 + TAIL_LEN / VB_W)) cometX = -80;

    // Wavey movement: the comet bobs up and down along the wave.
    const dy = curveYAt(cometX) - waveHeight / 2;
    comet.style.transform = `translate(${cometX}px, ${dy}px)`;
    positionTail();

    if (!paused) rafId = requestAnimationFrame(tick);
  };

  const start = () => {
    if (!paused && !rafId) {
      measure();
      rafId = requestAnimationFrame(tick);
    }
  };

  const stop = () => {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  };

  row.addEventListener("mouseenter", () => { paused = true; stop(); });
  row.addEventListener("mouseleave", () => { paused = false; start(); });
  window.addEventListener("resize", () => { measure(); }, { passive: true });

  // Don't spin the rAF loop while the row is off-screen — or display:none
  // on phones, where the strip is hidden.
  measure();
  if (row.offsetParent) start();
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) start();
    else stop();
  }).observe(row);
}

/* -------- hero process marquee: auto-scroll the step cards right to left on narrow viewports --------
   At <=980px the five step cards become a self-running ticker that drifts
   right to left and loops seamlessly. The track is given an aria-hidden
   duplicate of the set so the CSS -50% translate lands the copy exactly
   where the originals were (no visible jump at the loop point). With
   reduced motion — or on wide viewports — the row stays a plain, manually
   scrollable strip (no clones, no animation). */
function initHeroMarquee() {
  const row = document.querySelector(".process-row");
  const track = document.querySelector(".process-track");
  if (!row || !track) return;

  const originals = Array.from(track.querySelectorAll(".process-card"));
  const mqNarrow = window.matchMedia("(max-width: 980px)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  const apply = () => {
    track.querySelectorAll("[data-marquee-clone]").forEach((c) => c.remove());
    if (!mqNarrow.matches || reduced.matches) {
      row.classList.remove("is-marquee");
      return;
    }
    originals.forEach((c) => {
      const cl = c.cloneNode(true);
      cl.setAttribute("data-marquee-clone", "");
      cl.setAttribute("aria-hidden", "true");
      track.appendChild(cl);
    });
    row.classList.add("is-marquee");
  };

  apply();
  mqNarrow.addEventListener("change", apply);
  reduced.addEventListener("change", apply);
}

/* -------- hero video: reduced motion + mobile power savings -------- */
function initHeroVideo() {
  bindAutoVideo(document.getElementById("hero-video"));
}

function bindAutoVideo(video) {
  if (!video) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    video.pause();
    video.currentTime = 0;
    video.removeAttribute("autoplay");
    return;
  }

  // Phones: don't eagerly fetch the whole clip — the poster holds the
  // first frame, so the browser can start downloading on demand.
  if (window.matchMedia("(max-width: 720px)").matches) {
    video.preload = "metadata";
  }

  // Stop decoding (and spending battery/bandwidth) while the hero is
  // off-screen or the tab is hidden.
  let inView = true;
  const sync = () => {
    if (inView && document.visibilityState === "visible") {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  }).observe(video);
  document.addEventListener("visibilitychange", sync);
}

/* -------- reel player (animation.html): the overlay button starts the
   showreel with sound — the click is a user gesture, so unmuted playback is
   allowed. Once it has played, the overlay stays out of the way and the
   native controls take over. -------- */
function initReelPlayer() {
  const video = document.getElementById("reel-video");
  const play = document.querySelector(".reel-play");
  if (!video || !play) return;

  play.addEventListener("click", () => {
    video.muted = false;
    video.play().catch(() => {});
  });

  video.addEventListener("play", () => {
    play.classList.add("is-hidden");
    play.setAttribute("aria-hidden", "true");
    play.tabIndex = -1;
  });
}

/* -------- YouTube facade (real-estate.html, walkthrough.html): the frame
   holds a local poster + play overlay; clicking swaps in a youtube-nocookie
   iframe, so nothing is requested from YouTube until the visitor asks for
   it. Any .reel-frame carrying data-yt-id is wired up. -------- */
function initYtFacade() {
  const frame = document.querySelector(".reel-frame[data-yt-id]");
  const play = frame && frame.querySelector(".reel-play");
  if (!frame || !play) return;

  play.addEventListener("click", () => {
    const id = frame.dataset.ytId;
    if (!id || frame.querySelector("iframe")) return;

    // YouTube refuses embeds from file:// pages (player config error 153):
    // an opaque origin can never send the referrer the player config needs,
    // under any referrer policy. Show how to preview instead of a dead player.
    if (window.location.protocol === "file:") {
      const note = document.createElement("p");
      note.className = "reel-note";
      note.textContent =
        "YouTube embeds don't play from file:// pages — open this page through a local server (for example: npx serve) to watch the film.";
      frame.appendChild(note);
      play.classList.add("is-hidden");
      play.setAttribute("aria-hidden", "true");
      play.tabIndex = -1;
      return;
    }

    const iframe = document.createElement("iframe");
    iframe.src =
      "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
    iframe.title = frame.dataset.ytTitle || "Video player";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    frame.appendChild(iframe);

    play.classList.add("is-hidden");
    play.setAttribute("aria-hidden", "true");
    play.tabIndex = -1;
  });
}

/* -------- custom cursor (fine pointer only) -------- */
function initCustomCursor() {
  const dot = document.getElementById("cursor-dot");
  if (!dot) return;

  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!isFinePointer) {
    dot.remove();
    return;
  }

  document.documentElement.classList.add("has-custom-cursor");

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;

  window.addEventListener(
    "mousemove",
    (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    },
    { passive: true }
  );

  document.querySelectorAll(".project-card, [data-cursor='view']").forEach((el) => {
    el.addEventListener("mouseenter", () => dot.classList.add("is-view"));
    el.addEventListener("mouseleave", () => dot.classList.remove("is-view"));
  });

  document.addEventListener("mouseleave", () => dot.classList.add("is-hidden"));
  document.addEventListener("mouseenter", () => dot.classList.remove("is-hidden"));
}

/* -------- hero parallax: cards & stats drift toward the cursor --------
   The cursor's offset from the hero center becomes --mx/--my (-1..1) on
   :root. CSS turns those into opposite-direction translates on .hero-stats
   and .process-row, so the two planes separate as the pointer moves. Values
   are eased toward the target each frame for a smooth follow rather than a
   jumpy 1:1 track. */
function initHeroParallax() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  // Depth / fine-pointer only: no parallax on touch devices.
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!isFinePointer) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  const offsetOf = (e) => {
    const r = hero.getBoundingClientRect();
    const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    return [Math.max(-1, Math.min(1, nx)), Math.max(-1, Math.min(1, ny))];
  };

  const apply = (x, y) => {
    root.style.setProperty("--mx", Number(x).toFixed(4));
    root.style.setProperty("--my", Number(y).toFixed(4));
  };

  if (prefersReduced) {
    // No easing drift: apply the offset directly as the pointer moves, and
    // settle instantly on leave.
    hero.addEventListener("mousemove", (e) => apply(...offsetOf(e)), { passive: true });
    hero.addEventListener("mouseleave", () => apply(0, 0));
    return;
  }

  // Smooth mode: ease the applied value toward the cursor target each frame.
  let tx = 0, ty = 0; // target: cursor offset from hero center, clamped -1..1
  let cx = 0, cy = 0; // eased value actually applied to :root
  let rafId = 0;
  const EASE = 0.09; // follow factor — lower = smoother, more lagging

  const frame = () => {
    cx += (tx - cx) * EASE;
    cy += (ty - cy) * EASE;
    apply(cx, cy);
    // Settle to the target and stop the loop when it has nothing left to do.
    if (Math.abs(tx - cx) < 0.001 && Math.abs(ty - cy) < 0.001) {
      cx = tx;
      cy = ty;
      rafId = 0;
      return;
    }
    rafId = requestAnimationFrame(frame);
  };

  const start = () => {
    if (rafId) return;
    rafId = requestAnimationFrame(frame);
  };

  hero.addEventListener("mousemove", (e) => {
    [tx, ty] = offsetOf(e);
    start();
  }, { passive: true });

  hero.addEventListener("mouseleave", () => {
    tx = 0;
    ty = 0;
    start(); // eases home instead of snapping
  });
}

/* -------- hero CTA: magnetic pull toward the cursor --------
   The "Start Your Project" button drifts a little toward the cursor while it's
   close (within RADIUS), and eases home when the cursor is far / leaves. The
   offset rides --mag-x/--mag-y, which the button's transform reads; the .btn
   transform transition eases it. Fine pointer only, off under reduced motion. */
function initMagneticCta() {
  const btn = document.querySelector(".hero .btn-primary");
  if (!btn) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const RADIUS = 240; // px: how close the cursor must be for the pull to engage
  const MAX_OFFSET = 12; // px: how far the button travels toward the cursor
  const k = MAX_OFFSET / RADIUS;

  const apply = (ox, oy) => {
    btn.style.setProperty("--mag-x", ox.toFixed(1) + "px");
    btn.style.setProperty("--mag-y", oy.toFixed(1) + "px");
  };

  const onMove = (e) => {
    // getBoundingClientRect includes the current drift, so the pull is
    // self-limiting: the closer the button is pulled to the cursor, the
    // smaller the remaining offset — it settles smoothly, no snapping.
    const r = btn.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    if (Math.hypot(dx, dy) >= RADIUS) { apply(0, 0); return; }
    apply(dx * k, dy * k);
  };

  window.addEventListener("mousemove", onMove, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => apply(0, 0), { passive: true });
}

/* -------- content: draggable before/after divider --------
   The handle (and a click/tap on the frame) moves the divider; --ba-x drives
   both the keyline position and the "raw model" clip, so dragging reveals more
   or less of the finished render. */
function initBeforeAfter() {
  const stage = document.getElementById("ba-stage");
  const frame = document.getElementById("ba-frame");
  if (!stage || !frame) return;

  const handle = frame.querySelector(".ba-handle");
  let dragging = false;

  const setX = (clientX) => {
    const r = frame.getBoundingClientRect();
    let p = ((clientX - r.left) / r.width) * 100;
    if (p < 0) p = 0; else if (p > 100) p = 100;
    frame.style.setProperty("--ba-x", p.toFixed(2) + "%");
    if (handle) {
      handle.setAttribute("aria-valuenow", String(Math.round(p)));
    }
  };

  handle.addEventListener("pointerdown", (e) => {
    dragging = true;
    handle.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointerdown", (e) => {
    if (e.target === handle) return;
    dragging = true;
    setX(e.clientX);
  });

  window.addEventListener("pointermove", (e) => {
    if (dragging) setX(e.clientX);
  });
  window.addEventListener("pointerup", () => { dragging = false; });
  window.addEventListener("pointercancel", () => { dragging = false; });

  handle.addEventListener("keydown", (e) => {
    const r = frame.getBoundingClientRect();
    const cur = parseFloat(getComputedStyle(frame).getPropertyValue("--ba-x")) || 40;
    let p = cur;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") p -= 2;
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") p += 2;
    else if (e.key === "Home") p = 0;
    else if (e.key === "End") p = 100;
    else return;
    e.preventDefault();
    if (p < 0) p = 0; else if (p > 100) p = 100;
    frame.style.setProperty("--ba-x", p + "%");
    handle.setAttribute("aria-valuenow", String(Math.round(p)));
  });
}

/* -------- interior page: "The Rooms" scroll tour --------------------------
   interior.html only — a no-op on other pages. A 520vh track pins the
   full-viewport stage; scroll progress crossfades the five room slides
   (with a slow Ken Burns drift), dissolves the hero UI, and drives the
   live "0X / 05" caption plus the tick progress along the right edge.
   Under prefers-reduced-motion the CSS unpins the section into a plain
   stacked gallery and this controller hands over to it. */
function initInteriorRooms() {
  const tour = document.querySelector(".rooms-tour");
  if (!tour) return;

  const stage = tour.querySelector(".rooms-stage");
  const heroUi = tour.querySelector(".rooms-hero-ui");
  const caption = tour.querySelector(".rooms-caption");
  const curEl = tour.querySelector(".rooms-cur");
  const nameEl = tour.querySelector(".rooms-name");
  const noteEl = tour.querySelector(".rooms-note");
  const progress = tour.querySelector(".rooms-progress");
  const slides = Array.from(tour.querySelectorAll(".rooms-slide"));
  const ticks = Array.from(tour.querySelectorAll(".rooms-tick"));
  if (!slides.length || !caption) return;

  const n = slides.length;
  const fade = 0.3; // share of one band each slide crossfades over

  // Single source of truth: the reduced-motion captions on each slide
  const rooms = slides.map((s) => {
    const text = (sel) => {
      const el = s.querySelector(sel);
      return el ? el.textContent : "";
    };
    return { num: text(".rc-num"), name: text(".rc-name"), note: text(".rc-note") };
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    tour.classList.add("is-reduced");
    return;
  }

  let active = -1;
  let swapTimer = 0;
  const setActive = (i) => {
    if (i === active) return;
    const first = active < 0;
    active = i;
    const apply = () => {
      curEl.textContent = rooms[i].num;
      nameEl.textContent = rooms[i].name;
      noteEl.textContent = rooms[i].note;
      caption.classList.remove("is-swap");
    };
    if (first) {
      apply(); // HTML already holds room 01 — just track it
      return;
    }
    // fade out, swap text, fade back in
    caption.classList.add("is-swap");
    window.clearTimeout(swapTimer);
    swapTimer = window.setTimeout(apply, 190);
  };

  const update = () => {
    const rect = tour.getBoundingClientRect();
    const travel = tour.offsetHeight - stage.clientHeight;
    const p = travel > 0 ? Math.min(Math.max(-rect.top / travel, 0), 1) : 0;
    const x = p * n; // 0..n, one band per room

    // Hero UI dissolves across the first ~14% of the travel
    const hp = Math.min(p / 0.14, 1);
    heroUi.style.opacity = (1 - hp).toFixed(3);
    heroUi.style.transform = "translateY(" + (-hp * 34).toFixed(1) + "px)";

    // Caption + tick progress fade in just after the hero leaves
    const capP = Math.min(Math.max((p - 0.1) / 0.08, 0), 1);
    caption.style.opacity = capP.toFixed(3);
    progress.style.opacity = capP.toFixed(3);

    // Slides: full hold inside their band, crossfade over `fade` either side.
    // DOM order puts the incoming slide on top, so it works scrolling both ways.
    slides.forEach((slide, i) => {
      const d = x - i;
      let o;
      if (d <= -fade) o = 0;
      else if (d <= 0) o = (d + fade) / fade;
      else if (d <= 1) o = 1;
      else if (d <= 1 + fade) o = (1 + fade - d) / fade;
      else o = 0;
      o = Math.min(Math.max(o, 0), 1);
      slide.style.opacity = o.toFixed(3);
      if (o > 0.001) {
        // slow Ken Burns drift as the room holds
        const t = Math.min(Math.max(d, 0), 1);
        const img = slide.firstElementChild;
        if (img) img.style.transform = "scale(" + (1.02 + t * 0.06).toFixed(4) + ")";
      }
    });

    // Ticks fill one per band
    ticks.forEach((tick, i) => {
      tick.style.setProperty("--fill", Math.min(Math.max(x - i, 0), 1).toFixed(3));
    });

    // Live caption: hand off at the mid-crossfade of each boundary
    setActive(Math.min(Math.floor(x + fade / 2), n - 1));
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      ticking = false;
      update();
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}
