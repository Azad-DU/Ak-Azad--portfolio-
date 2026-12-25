(() => {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* ==========================================================================
     Project Case Study Data (grounded in Ak Azad's real GitHub & portfolio)
     ========================================================================== */
  const PROJECTS = [
    {
      id: "pathshala",
      index: "01",
      category: "Flagship Mobile App · Engineering",
      title: "পাঠশালা — Pathshala",
      subtitle:
        "An offline-first Bengali classic literary library and distraction-free reader built for instant, uninterrupted reading across Android and iOS.",
      image: "assets/project-pathshala.jpg",
      imageAlt: "Pathshala mobile reading app showcase on warm travertine stone beside a vintage linen book",
      tone: "terracotta",
      specs: [
        { key: "Stack", val: "Expo SDK 58 · RN 0.88" },
        { key: "Language", val: "TypeScript" },
        { key: "Catalog", val: "297 Books · 9,278 Pieces" },
        { key: "Year", val: "2026" },
      ],
      challenge:
        "Classic Bengali literature is often fragmented across slow, ad-heavy web pages that break offline and ignore Bengali Unicode search quirks such as nukta decompositions and look-alike glyphs.",
      approach:
        "Architected a modular offline-first Expo application bundling complete works from Rabindranath Tagore and Bibhutibhushan Bandyopadhyay. Added Liquid Glass floating reader controls, AsyncStorage progress persistence, and a custom two-tier Bengali normalization engine.",
      highlights: [
        "297 offline works (38 Bibhutibhushan, 259 Tagore) totaling 9,278 chapters, poems, songs, dramas, and essays.",
        "Two-tier Bengali search normalization (normalizeBangla & looseBangla) across titles and chapter contents.",
        "Four eye-comfort reading themes: Paper Beige, Antique Book, Terracotta, and Deep Forest Night Mode.",
        "Automated Android APK releases via GitHub Actions and EAS Build profiles.",
      ],
      ctaLabel: "View on GitHub",
      ctaHref: "https://github.com/Azad-DU/pathshala",
      external: true,
    },
    {
      id: "future-tech",
      index: "02",
      category: "Web Engineering · React 19",
      title: "Future-Tech Storefront",
      subtitle:
        "A fast, motion-choreographed modern e-commerce application engineered with React 19, TypeScript, Vite, and crisp client-side routing.",
      image: "assets/project-future-tech.jpg",
      imageAlt: "Brushed aluminum audio device and dark anodized smart controller on limestone plinth",
      tone: "forest",
      specs: [
        { key: "Stack", val: "React 19 · Vite 7" },
        { key: "Motion", val: "Framer Motion 12" },
        { key: "Language", val: "TypeScript 5.9" },
        { key: "Year", val: "2025" },
      ],
      challenge:
        "Modern hardware and tech storefronts often feel cluttered and sluggish, sacrificing tactile product clarity under heavy layout chrome.",
      approach:
        "Built a modular Vite + TypeScript architecture using React Router 7 and Lucide iconography, pairing restrained layout composition with smooth Framer Motion transitions and GitHub Pages deployment scripts.",
      highlights: [
        "Componentized React 19 + TypeScript storefront with strict ESLint configuration.",
        "Smooth state transitions and micro-interactions powered by Framer Motion 12.",
        "Clean build & deployment pipeline configured for instant static hosting.",
      ],
      ctaLabel: "View on GitHub",
      ctaHref: "https://github.com/Azad-DU/Future-Tech",
      external: true,
    },
    {
      id: "smart-ecom",
      index: "03",
      category: "UI & Concept · Interactive Flow",
      title: "Smart Futuristic E-Commerce",
      subtitle:
        "A four-page smart-living storefront prototype exploring voice-assisted discovery, comparison tools, and editorial product interaction design.",
      image: "assets/project-smart-ecom.jpg",
      imageAlt: "Sculptural ceramic smart lamp beside a smoked glass home hub on a pale oak credenza",
      tone: "terracotta",
      specs: [
        { key: "Pages", val: "Home · Catalog · Cart · Profile" },
        { key: "Stack", val: "HTML · CSS · JavaScript" },
        { key: "Docs", val: "Design & Interaction Guides" },
        { key: "Year", val: "2025" },
      ],
      challenge:
        "Translate complex smart-home device discovery, compatibility checking, and checkout flows into an intuitive visual concept without overwhelming shoppers.",
      approach:
        "Documented full design tokens, interaction choreography, and information architecture before implementing multi-page HTML/JS flows covering catalog filtering, smart cart summaries, and profile dashboards.",
      highlights: [
        "Dedicated design.md, interaction.md, and outline.md architecture specifications.",
        "Multi-dimensional catalog filtering and interactive cart summary flows.",
        "Focused on clear hierarchy, product preview motion, and tactile hover feedback.",
      ],
      ctaLabel: "View on GitHub",
      ctaHref: "https://github.com/Azad-DU/Smart-Futuristic-E-commerce",
      external: true,
    },
    {
      id: "accounting",
      index: "04",
      category: "Full-Stack Web · Education",
      title: "Accounting Learning Hub",
      subtitle:
        "An interactive learning portal for mastering accounting fundamentals with structured study topics, authentication views, and Python/Flask backend scaffolding.",
      image: "assets/project-accounting.jpg",
      imageAlt: "Flat-lay of dot-grid ledger notebook, green fountain pen, brass ruler, and matte calculator",
      tone: "forest",
      specs: [
        { key: "Frontend", val: "HTML · CSS · JS" },
        { key: "Backend", val: "Python · Flask · SQLite" },
        { key: "Domain", val: "akazad.qzz.io" },
        { key: "Year", val: "2025" },
      ],
      challenge:
        "Accounting concepts can feel intimidating to beginners when taught purely through dense static PDFs or cluttered textbook tables.",
      approach:
        "Paired structured topic modules and clean typography with a lightweight Flask backend, database initialization and seed scripts, registration/login flows, and companion personal portfolio pages.",
      highlights: [
        "Structured learning topics covering core accounting principles and study navigation.",
        "Flask application with SQLite initialization (init_db.py) and sample seeding (seed.py).",
        "Custom domain configured via CNAME (www.akazad.qzz.io).",
      ],
      ctaLabel: "View on GitHub",
      ctaHref: "https://github.com/Azad-DU/accounting-learning-website",
      external: true,
    },
    {
      id: "kazi-kitchen",
      index: "05",
      category: "Growth & Video SEO · USA",
      title: "Kazi Kitchen — YouTube Growth",
      subtitle:
        "Scaled a small-business culinary channel from 2,000 to 18,000 subscribers in four months through systematic Video SEO and thumbnail craft.",
      image: null,
      kpi: "2K → 18K",
      kpiLabel: "Subscribers in 4 months",
      tone: "terracotta",
      specs: [
        { key: "Client", val: "Kazi Kitchen (USA)" },
        { key: "Channel", val: "YouTube Search & Suggested" },
        { key: "Timeline", val: "4 Months" },
        { key: "Growth", val: "9× Subscribers" },
      ],
      challenge:
        "Quality recipes and consistent filming were already in place, yet poor keyword targeting, flat titles, and low-contrast thumbnails kept discovery stalled at 2K subscribers.",
      approach:
        "Rebuilt the upload workflow around search-intent keyword clustering, curiosity-balanced title hooks, custom high-contrast thumbnail templates, and end-screen session looping.",
      highlights: [
        "Grew organic subscriber base from 2,000 to 18,000 (+16,000 net new subscribers).",
        "Established repeatable SEO metadata & chapter checklists for every new upload.",
        "Compounded evergreen search views into recurring suggested-feed momentum.",
      ],
      ctaLabel: "Start a growth project",
      ctaHref: "#contact",
      external: false,
    },
    {
      id: "trendwear",
      index: "06",
      category: "Organic Social · Brand Growth",
      title: "TrendWear BD — Instagram Engine",
      subtitle:
        "Delivered 430% organic audience growth in 90 days while sustaining a 15%+ engagement rate for an apparel brand.",
      image: null,
      kpi: "+430%",
      kpiLabel: "Organic lift in 3 months",
      tone: "forest",
      specs: [
        { key: "Client", val: "TrendWear BD" },
        { key: "Channel", val: "Instagram Reels & Feed" },
        { key: "Timeline", val: "3 Months" },
        { key: "Engagement", val: "15%+ Average Rate" },
      ],
      challenge:
        "Inconsistent visual framing and unfocused hashtag use made the brand blend into crowded fashion feeds without building repeat community interaction.",
      approach:
        "Introduced a cohesive visual grid rhythm, short-form reel hooks focused on styling utility, intent-tiered hashtag research, and active daily community engagement.",
      highlights: [
        "Achieved 430% organic follower growth across a 90-day sprint.",
        "Maintained a consistent 15%+ engagement rate across reels and carousel drops.",
        "Standardized brand visual guidelines so campaigns stayed recognizable at a glance.",
      ],
      ctaLabel: "Discuss social growth",
      ctaHref: "#contact",
      external: false,
    },
    {
      id: "fitzone",
      index: "07",
      category: "Email Funnel · App Launch",
      title: "FitZone App — Launch Funnel",
      subtitle:
        "Converted early audience interest into 1,200 pre-launch sign-ups in 14 days with a focused email nurture sequence.",
      image: null,
      kpi: "1,200",
      kpiLabel: "Pre-launch sign-ups in 2 weeks",
      tone: "terracotta",
      specs: [
        { key: "Client", val: "FitZone App" },
        { key: "Channel", val: "Pre-Launch Email Sequence" },
        { key: "Open Rate", val: "38%" },
        { key: "CTR", val: "22%" },
      ],
      challenge:
        "Launching a new fitness app requires momentum on day one — a passive signup form rarely earns repeat attention or high day-one activation.",
      approach:
        "Structured a concise 14-day pre-launch cadence pairing clear value framing, social proof snapshots, and countdown reminders tuned for high mobile readability.",
      highlights: [
        "Captured 1,200 qualified waitlist sign-ups within two weeks.",
        "Sustained a 38% open rate across the launch nurture sequence.",
        "Delivered a 22% click-through rate leading into launch day.",
      ],
      ctaLabel: "Plan a launch funnel",
      ctaHref: "#contact",
      external: false,
    },
  ];

  /* ==========================================================================
     Interactive Growth Lab Campaign Data
     ========================================================================== */
  const CAMPAIGNS = {
    kazi: {
      title: "Kazi Kitchen",
      summary:
        "Re-engineered video SEO, title curiosity gaps, and custom thumbnails to unlock compounding organic search momentum over 4 months.",
      unitLabel: "Total Subscribers",
      curveTag: "YouTube SEO · 4-Month Arc",
      stats: [
        { key: "Start", val: "2,000" },
        { key: "Month 4", val: "18,000" },
        { key: "Multiple", val: "9.0×" },
      ],
      points: [
        { label: "Start", value: 2000, display: "2,000", note: "Baseline audit & metadata reset" },
        { label: "Month 1", value: 4200, display: "4,200", note: "Search-intent keyword clusters shipped" },
        { label: "Month 2", value: 8100, display: "8,100", note: "High-contrast thumbnail system lifted CTR" },
        { label: "Month 3", value: 12900, display: "12,900", note: "Session loops drove suggested-feed lift" },
        { label: "Month 4", value: 18000, display: "18,000", note: "Compounding search & suggested flywheel" },
      ],
      max: 20000,
    },
    trendwear: {
      title: "TrendWear BD",
      summary:
        "Built a repeatable reel cadence, consistent visual brand identity, and tiered hashtag strategy that lifted organic reach without paid ads.",
      unitLabel: "Relative Audience Index (Start = 100)",
      curveTag: "Instagram Growth · 90-Day Sprint",
      stats: [
        { key: "Start Index", val: "100" },
        { key: "Day 90", val: "530" },
        { key: "Engagement", val: "15%+" },
      ],
      points: [
        { label: "Start", value: 100, display: "100%", note: "Baseline content audit & visual reset" },
        { label: "Week 3", value: 165, display: "165%", note: "Unified reel pacing & cover templates" },
        { label: "Week 6", value: 270, display: "270%", note: "Hashtag taxonomy & save-worthy carousels" },
        { label: "Week 9", value: 395, display: "395%", note: "Community response loops doubled shares" },
        { label: "Week 12", value: 530, display: "530%", note: "+430% total growth at 15%+ engagement" },
      ],
      max: 600,
    },
    fitzone: {
      title: "FitZone App",
      summary:
        "Designed a pre-launch email capture and nurture sequence that turned early interest into 1,200 qualified sign-ups in just 14 days.",
      unitLabel: "Pre-Launch Sign-Ups",
      curveTag: "Email Launch Funnel · 14 Days",
      stats: [
        { key: "Sign-Ups", val: "1,200" },
        { key: "Open Rate", val: "38%" },
        { key: "CTR", val: "22%" },
      ],
      points: [
        { label: "Day 1", value: 90, display: "90", note: "Teaser drop to seed list" },
        { label: "Day 4", value: 290, display: "290", note: "Early-access value sequence launched" },
        { label: "Day 7", value: 560, display: "560", note: "Social proof follow-up hit 38% open rate" },
        { label: "Day 11", value: 890, display: "890", note: "Countdown reminder drove 22% CTR" },
        { label: "Day 14", value: 1200, display: "1,200", note: "Closed waitlist with 1,200 sign-ups" },
      ],
      max: 1400,
    },
  };

  /* ==========================================================================
     1. Toast Notification Helper
     ========================================================================== */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2800);
  }

  /* ==========================================================================
     2. Two-State Theme Toggle (following Modern Web Guidance)
     ========================================================================== */
  const colorMeta = document.querySelector('meta[name="color-scheme"]');
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeToggleText = document.getElementById("theme-toggle-text");

  function getStoredScheme() {
    try {
      const value = localStorage.getItem("color-scheme");
      return value === "light" || value === "dark" ? value : null;
    } catch (_) {
      return null;
    }
  }

  function getRenderedScheme() {
    const stored = getStoredScheme();
    if (stored) return stored;
    return prefersDarkScheme.matches ? "dark" : "light";
  }

  function applyScheme(storedValue) {
    if (colorMeta) {
      colorMeta.content = storedValue ?? "light dark";
    }
    if (storedValue) {
      document.documentElement.dataset.theme = storedValue;
    } else {
      delete document.documentElement.dataset.theme;
    }
    if (themeToggleText && themeToggleBtn) {
      const rendered = storedValue ?? (prefersDarkScheme.matches ? "dark" : "light");
      const nextLabel = rendered === "dark" ? "Switch to light theme" : "Switch to dark theme";
      themeToggleText.textContent = nextLabel;
      themeToggleBtn.setAttribute("aria-label", nextLabel);
    }
  }

  applyScheme(getStoredScheme());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentRendered = getRenderedScheme();
      const target = currentRendered === "dark" ? "light" : "dark";
      const system = prefersDarkScheme.matches ? "dark" : "light";

      try {
        if (target === system) {
          localStorage.removeItem("color-scheme");
          applyScheme(null);
        } else {
          localStorage.setItem("color-scheme", target);
          applyScheme(target);
        }
      } catch (_) {
        applyScheme(target);
      }

      if (heroCanvasAPI) {
        heroCanvasAPI.renderFrame();
      }
    });
  }

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      applyScheme(getStoredScheme());
      if (heroCanvasAPI) heroCanvasAPI.renderFrame();
    }
  });

  prefersDarkScheme.addEventListener("change", () => {
    applyScheme(getStoredScheme());
    if (heroCanvasAPI) heroCanvasAPI.renderFrame();
  });

  /* ==========================================================================
     3. Scroll Progress & Shrinking Header Fallbacks
     ========================================================================== */
  const scrollProgressEl = document.getElementById("scroll-progress");
  const headerEl = document.getElementById("site-header");

  const supportsScrollTimeline =
    window.CSS &&
    CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");

  function updateScrollChrome() {
    const scrollY = window.scrollY;
    if (headerEl) {
      headerEl.classList.toggle("is-scrolled", scrollY > 40);
    }
    if (scrollY < 260) {
      document.querySelectorAll(".primary-nav .nav-link.is-active").forEach((el) => {
        el.classList.remove("is-active");
      });
    }
    if (scrollProgressEl && !supportsScrollTimeline) {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));
      scrollProgressEl.style.transform = `scaleX(${ratio})`;
    }
  }

  window.addEventListener("scroll", updateScrollChrome, { passive: true });
  updateScrollChrome();

  /* Active section indicator */
  const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ==========================================================================
     4. Top-Layer Dialog Helpers (with Firefox/Safari exit & closedby fallback)
     ========================================================================== */
  let supportsDisplayTransitionCache;
  function canTransitionDisplay() {
    if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransitionCache = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransitionCache;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
  }

  async function closeTopLayerDialog(dialog) {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 600)),
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }
    dialog.close();
  }

  function setupDialogFallbacks(dialog) {
    if (!dialog) return;
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeTopLayerDialog(dialog);
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e)) {
          closeTopLayerDialog(dialog);
        }
      });
    }
  }

  /* Mobile Nav Drawer */
  const menuToggle = document.getElementById("menu-toggle");
  const navDrawer = document.getElementById("nav-drawer");
  const drawerClose = document.getElementById("drawer-close");

  setupDialogFallbacks(navDrawer);

  if (menuToggle && navDrawer) {
    menuToggle.addEventListener("click", () => {
      navDrawer.showModal();
      menuToggle.setAttribute("aria-expanded", "true");
    });

    navDrawer.addEventListener("close", () => {
      menuToggle.setAttribute("aria-expanded", "false");
    });

    drawerClose?.addEventListener("click", () => closeTopLayerDialog(navDrawer));

    navDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeTopLayerDialog(navDrawer));
    });
  }

  /* ==========================================================================
     5. Interactive Flowing Topographic Ink-Contour Canvas (Hero)
     ========================================================================== */
  function initHeroCanvas() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const motionBtn = document.getElementById("motion-toggle");
    const motionLabel = document.getElementById("motion-label");
    const motionIcon = document.getElementById("motion-icon");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isPaused = prefersReducedMotion.matches;
    let isInView = true;
    let time = 0;
    let lastScrollY = window.scrollY;
    let scrollEnergy = 0;

    const pointer = {
      x: 0.72,
      y: 0.42,
      tx: 0.72,
      ty: 0.42,
      active: false,
    };

    function updateMotionUI() {
      if (!motionBtn || !motionLabel || !motionIcon) return;
      if (isPaused) {
        motionLabel.textContent = "Play motion";
        motionBtn.setAttribute("aria-label", "Play background animation");
        motionIcon.innerHTML = '<path d="M2.5 1.5l8 4.5-8 4.5z" />';
      } else {
        motionLabel.textContent = "Pause motion";
        motionBtn.setAttribute("aria-label", "Pause background animation");
        motionIcon.innerHTML =
          '<rect x="2" y="1.5" width="3" height="9" rx="0.8" /><rect x="7" y="1.5" width="3" height="9" rx="0.8" />';
      }
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame();
    }

    function getPalette() {
      const isDark = getRenderedScheme() === "dark";
      return isDark
        ? {
            washA: "rgba(226, 114, 71, 0.12)",
            washB: "rgba(125, 176, 148, 0.10)",
            inkLine: "rgba(242, 238, 230, 0.085)",
            accentLine: "rgba(226, 114, 71, 0.34)",
            forestLine: "rgba(125, 176, 148, 0.24)",
          }
        : {
            washA: "rgba(185, 77, 37, 0.085)",
            washB: "rgba(42, 77, 62, 0.075)",
            inkLine: "rgba(21, 28, 24, 0.075)",
            accentLine: "rgba(185, 77, 37, 0.26)",
            forestLine: "rgba(42, 77, 62, 0.20)",
          };
    }

    function renderFrame() {
      const palette = getPalette();
      ctx.clearRect(0, 0, width, height);

      // Soft organic atmospheric wash anchored toward the right-center focal area
      const gx = width * (0.64 + (pointer.x - 0.5) * 0.14);
      const gy = height * (0.38 + (pointer.y - 0.5) * 0.12);
      const gradA = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(width, height) * 0.52);
      gradA.addColorStop(0, palette.washA);
      gradA.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gradA;
      ctx.fillRect(0, 0, width, height);

      const gx2 = width * 0.22;
      const gy2 = height * 0.72;
      const gradB = ctx.createRadialGradient(gx2, gy2, 0, gx2, gy2, Math.max(width, height) * 0.48);
      gradB.addColorStop(0, palette.washB);
      gradB.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gradB;
      ctx.fillRect(0, 0, width, height);

      // Organic flowing ink contour ribbons
      const lines = width < 700 ? 11 : 17;
      const segments = width < 700 ? 44 : 76;
      const px = pointer.x * width;
      const py = pointer.y * height;
      const influenceRadius = Math.min(width, height) * 0.36;

      for (let i = 0; i < lines; i++) {
        const progress = i / (lines - 1);
        const baseY = height * (0.24 + progress * 0.72);
        const isAccent = i === Math.floor(lines * 0.35) || i === Math.floor(lines * 0.72);
        const isForest = i === Math.floor(lines * 0.54);

        ctx.beginPath();
        ctx.lineWidth = isAccent ? 1.55 : isForest ? 1.25 : 0.9;
        ctx.strokeStyle = isAccent
          ? palette.accentLine
          : isForest
          ? palette.forestLine
          : palette.inkLine;

        for (let s = 0; s <= segments; s++) {
          const u = s / segments;
          const x = u * width;

          const wave1 = Math.sin(u * 4.4 + time * 0.65 + i * 0.42) * (24 + progress * 18);
          const wave2 = Math.cos(u * 2.6 - time * 0.42 + i * 0.26) * (16 + scrollEnergy * 18);
          const tilt = (u - 0.5) * (height * -0.18) * (0.6 + progress * 0.4);

          let y = baseY + wave1 + wave2 + tilt;

          // Smooth pointer displacement ripple
          const dx = x - px;
          const dy = y - py;
          const dist = Math.hypot(dx, dy);
          if (dist < influenceRadius) {
            const falloff = Math.pow(1 - dist / influenceRadius, 2);
            const push = Math.sin(dist * 0.025 - time * 2.4) * 24 + 16;
            const smoothDir = Math.tanh(dy / 48);
            y += falloff * push * smoothDir * (pointer.active ? 1 : 0.45);
          }

          if (s === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }
    }

    function tick() {
      if (isPaused || !isInView) {
        rafId = null;
        return;
      }
      time += 0.011;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      scrollEnergy *= 0.92;
      renderFrame();
      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (!isPaused && isInView && rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    const heroSection = canvas.parentElement;
    if (heroSection) {
      heroSection.addEventListener(
        "pointermove",
        (e) => {
          const rect = heroSection.getBoundingClientRect();
          pointer.tx = (e.clientX - rect.left) / Math.max(1, rect.width);
          pointer.ty = (e.clientY - rect.top) / Math.max(1, rect.height);
          pointer.active = true;
          if (isPaused) renderFrame();
        },
        { passive: true }
      );
      heroSection.addEventListener("pointerleave", () => {
        pointer.active = false;
        pointer.tx = 0.72;
        pointer.ty = 0.42;
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        const delta = Math.abs(window.scrollY - lastScrollY);
        lastScrollY = window.scrollY;
        scrollEnergy = Math.min(1.8, scrollEnergy + delta * 0.014);
      },
      { passive: true }
    );

    if ("IntersectionObserver" in window && heroSection) {
      const heroObs = new IntersectionObserver(
        (entries) => {
          isInView = entries[0]?.isIntersecting ?? true;
          if (isInView) startLoop();
        },
        { threshold: 0.02 }
      );
      heroObs.observe(heroSection);
    }

    motionBtn?.addEventListener("click", () => {
      isPaused = !isPaused;
      updateMotionUI();
      if (isPaused) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        renderFrame();
      } else {
        startLoop();
      }
    });

    prefersReducedMotion.addEventListener("change", (e) => {
      isPaused = e.matches;
      updateMotionUI();
      if (isPaused && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
        renderFrame();
      } else {
        startLoop();
      }
    });

    window.addEventListener("resize", resize);
    updateMotionUI();
    resize();
    startLoop();

    return { renderFrame };
  }

  const heroCanvasAPI = initHeroCanvas();

  /* ==========================================================================
     6. Scroll-Triggered Reveals & Animated Metric Counters
     ========================================================================== */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* Count-up animation for Hero Metrics */
  const metricEls = Array.from(document.querySelectorAll(".metric-value[data-count]"));
  if (!prefersReducedMotion.matches && metricEls.length) {
    metricEls.forEach((el) => {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const duration = 1250;
      const startTime = performance.now() + 360;

      function step(now) {
        if (now < startTime) {
          window.requestAnimationFrame(step);
          return;
        }
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(target * eased);
        el.textContent = `${current.toLocaleString("en-US")}${suffix}`;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      }
      window.requestAnimationFrame(step);
    });
  }

  /* ==========================================================================
     7. Magnetic Buttons & Subtle 3D Tilt Cards (Desktop Fine Pointer Only)
     ========================================================================== */
  if (finePointer.matches && !prefersReducedMotion.matches) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.22;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });

    document.querySelectorAll(".work-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--spot-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--spot-y", `${(py * 100).toFixed(1)}%`);
        const rotY = (px - 0.5) * 3.2;
        const rotX = (0.5 - py) * 2.6;
        card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ==========================================================================
     8. Work Grid Filtering with View Transitions
     ========================================================================== */
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const workCards = Array.from(document.querySelectorAll(".work-card"));
  const workCount = document.getElementById("work-count");

  function applyFilter(filterValue) {
    let shown = 0;
    workCards.forEach((card) => {
      const match = filterValue === "all" || card.dataset.category === filterValue;
      card.hidden = !match;
      if (match) shown += 1;
    });

    filterBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === filterValue));
    });

    if (workCount) {
      workCount.textContent = `Showing ${shown} of ${workCards.length} projects`;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetFilter = btn.dataset.filter || "all";
      if (btn.getAttribute("aria-pressed") === "true") return;

      if (document.startViewTransition && !prefersReducedMotion.matches) {
        document.startViewTransition(() => applyFilter(targetFilter));
      } else {
        applyFilter(targetFilter);
      }
    });
  });

  /* ==========================================================================
     9. Case Study Modal Dialog
     ========================================================================== */
  const caseModal = document.getElementById("case-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalPrevBtn = document.getElementById("modal-prev");
  const modalNextBtn = document.getElementById("modal-next");
  const modalScroll = document.getElementById("modal-scroll");
  let activeProjectIndex = 0;

  setupDialogFallbacks(caseModal);

  function renderModal(index) {
    const project = PROJECTS[index];
    if (!project) return;
    activeProjectIndex = index;

    document.getElementById("modal-index").textContent = `Case Study ${project.index} / 0${PROJECTS.length}`;
    document.getElementById("modal-category").textContent = project.category;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-subtitle").textContent = project.subtitle;
    document.getElementById("modal-challenge").textContent = project.challenge;
    document.getElementById("modal-approach").textContent = project.approach;

    const mediaBox = document.getElementById("modal-hero-media");
    mediaBox.innerHTML = "";
    if (project.image) {
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = project.imageAlt || project.title;
      mediaBox.appendChild(img);
    } else {
      const graphic = document.createElement("div");
      graphic.className = "work-editorial-graphic";
      graphic.dataset.tone = project.tone || "terracotta";
      graphic.style.padding = "clamp(1.75rem, 4vw, 3rem)";
      graphic.innerHTML = `
        <div>
          <span class="mono" style="font-size:0.74rem;letter-spacing:0.08em;text-transform:uppercase;color:${
            project.tone === "forest" ? "var(--forest)" : "var(--accent)"
          };">${project.category}</span>
          <div class="graphic-kpi" style="font-size:clamp(3rem, 6vw, 4.8rem);margin-top:0.4rem;">${project.kpi}</div>
          <div class="graphic-kpi-label">${project.kpiLabel}</div>
        </div>
      `;
      mediaBox.appendChild(graphic);
    }

    const specsBox = document.getElementById("modal-specs");
    specsBox.innerHTML = project.specs
      .map(
        (s) =>
          `<div><span class="modal-spec-key">${s.key}</span><span class="modal-spec-val">${s.val}</span></div>`
      )
      .join("");

    const highlightsList = document.getElementById("modal-highlights-list");
    highlightsList.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join("");

    const cta = document.getElementById("modal-primary-cta");
    const ctaLabel = document.getElementById("modal-primary-cta-label");
    cta.href = project.ctaHref;
    ctaLabel.textContent = project.ctaLabel;
    if (project.external) {
      cta.target = "_blank";
      cta.rel = "noopener noreferrer";
    } else {
      cta.removeAttribute("target");
      cta.removeAttribute("rel");
      cta.onclick = () => closeTopLayerDialog(caseModal);
    }
    if (project.external) {
      cta.onclick = null;
    }

    if (modalScroll) {
      modalScroll.scrollTop = 0;
    }
  }

  workCards.forEach((card) => {
    card.addEventListener("click", () => {
      const idx = PROJECTS.findIndex((p) => p.id === card.dataset.projectId);
      if (idx === -1 || !caseModal) return;
      renderModal(idx);
      caseModal.showModal();
    });
  });

  modalCloseBtn?.addEventListener("click", () => closeTopLayerDialog(caseModal));

  modalPrevBtn?.addEventListener("click", () => {
    renderModal((activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length);
  });

  modalNextBtn?.addEventListener("click", () => {
    renderModal((activeProjectIndex + 1) % PROJECTS.length);
  });

  /* ==========================================================================
     10. Interactive Growth Lab SVG Visualizer
     ========================================================================== */
  const campaignTabs = Array.from(document.querySelectorAll(".campaign-btn"));
  const chartPanel = document.getElementById("growth-chart-panel");
  const chartStage = document.getElementById("chart-stage");
  const chartGrid = document.getElementById("chart-grid");
  const chartLine = document.getElementById("chart-line");
  const chartArea = document.getElementById("chart-area");
  const chartCursorLine = document.getElementById("chart-cursor-line");
  const chartPointsGroup = document.getElementById("chart-points");
  const chartXLabels = document.getElementById("chart-x-labels");

  const readoutValue = document.getElementById("chart-readout-value");
  const readoutLabel = document.getElementById("chart-readout-label");
  const milestonePeriod = document.getElementById("chart-milestone-period");
  const milestoneDesc = document.getElementById("chart-milestone-desc");
  const curveTag = document.getElementById("chart-curve-tag");
  const summaryText = document.getElementById("growth-summary-text");
  const summaryStats = document.getElementById("growth-summary-stats");

  const PAD = { left: 46, right: 24, top: 24, bottom: 48 };
  const VIEW_W = 640;
  const VIEW_H = 340;
  const PLOT_W = VIEW_W - PAD.left - PAD.right;
  const PLOT_H = VIEW_H - PAD.top - PAD.bottom;
  const SVG_NS = "http://www.w3.org/2000/svg";

  let activeCampaignKey = "kazi";
  let activePointIdx = 4;

  function buildSmoothPath(coords) {
    if (coords.length < 2) return "";
    let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
    for (let i = 0; i < coords.length - 1; i++) {
      const p0 = coords[i];
      const p1 = coords[i + 1];
      const midX = (p0.x + p1.x) / 2;
      d += ` C ${midX.toFixed(1)} ${p0.y.toFixed(1)}, ${midX.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }
    return d;
  }

  function updateReadout(campaign, pointIdx) {
    const pt = campaign.points[pointIdx] || campaign.points[campaign.points.length - 1];
    activePointIdx = pointIdx;
    readoutValue.textContent = pt.display;
    readoutLabel.textContent = campaign.unitLabel;
    milestonePeriod.textContent = pt.label;
    milestoneDesc.textContent = pt.note;
    chartStage?.setAttribute("aria-valuenow", String(pointIdx));

    const xStep = PLOT_W / Math.max(1, campaign.points.length - 1);
    const cx = PAD.left + pointIdx * xStep;
    chartCursorLine?.setAttribute("x1", cx.toFixed(1));
    chartCursorLine?.setAttribute("x2", cx.toFixed(1));

    chartPointsGroup?.querySelectorAll("circle").forEach((c, idx) => {
      c.classList.toggle("is-active", idx === pointIdx);
      c.setAttribute("r", idx === pointIdx ? "7.5" : "5");
    });
  }

  function renderCampaign(key) {
    const campaign = CAMPAIGNS[key];
    if (!campaign || !chartLine || !chartArea || !chartPointsGroup) return;
    activeCampaignKey = key;

    campaignTabs.forEach((tab) => {
      const selected = tab.dataset.campaign === key;
      tab.setAttribute("aria-selected", String(selected));
      if (selected && chartPanel) {
        chartPanel.setAttribute("aria-labelledby", tab.id);
      }
    });

    if (summaryText) summaryText.textContent = campaign.summary;
    if (summaryStats) {
      summaryStats.innerHTML = campaign.stats
        .map(
          (s) =>
            `<div><div class="summary-stat-val">${s.val}</div><div class="summary-stat-key">${s.key}</div></div>`
        )
        .join("");
    }
    if (curveTag) curveTag.textContent = campaign.curveTag;

    // Draw subtle horizontal grid lines
    chartGrid.innerHTML = "";
    for (let i = 0; i <= 3; i++) {
      const y = PAD.top + (PLOT_H / 3) * i;
      const line = document.createElementNS(SVG_NS, "line");
      line.setAttribute("x1", String(PAD.left));
      line.setAttribute("x2", String(VIEW_W - PAD.right));
      line.setAttribute("y1", y.toFixed(1));
      line.setAttribute("y2", y.toFixed(1));
      line.setAttribute("class", "chart-grid-line");
      chartGrid.appendChild(line);

      const labelVal = Math.round(campaign.max * (1 - i / 3));
      const label = document.createElementNS(SVG_NS, "text");
      label.setAttribute("x", String(PAD.left - 10));
      label.setAttribute("y", (y + 4).toFixed(1));
      label.setAttribute("text-anchor", "end");
      label.setAttribute("class", "chart-axis-text");
      label.textContent = labelVal >= 1000 ? `${(labelVal / 1000).toFixed(labelVal % 1000 === 0 ? 0 : 1)}K` : String(labelVal);
      chartGrid.appendChild(label);
    }

    const xStep = PLOT_W / Math.max(1, campaign.points.length - 1);
    const coords = campaign.points.map((pt, idx) => ({
      x: PAD.left + idx * xStep,
      y: PAD.top + PLOT_H - (pt.value / campaign.max) * PLOT_H,
    }));

    const linePath = buildSmoothPath(coords);
    const baselineY = PAD.top + PLOT_H;
    const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${baselineY} L ${coords[0].x.toFixed(1)} ${baselineY} Z`;

    chartLine.setAttribute("d", linePath);
    chartArea.setAttribute("d", areaPath);

    // Subtle stroke-draw animation on switch
    if (!prefersReducedMotion.matches && typeof chartLine.getTotalLength === "function") {
      const length = chartLine.getTotalLength();
      chartLine.style.transition = "none";
      chartLine.style.strokeDasharray = `${length}`;
      chartLine.style.strokeDashoffset = `${length}`;
      chartLine.getBoundingClientRect();
      chartLine.style.transition = "stroke-dashoffset 0.75s cubic-bezier(0.16, 1, 0.3, 1)";
      chartLine.style.strokeDashoffset = "0";
    }

    chartPointsGroup.innerHTML = "";
    chartXLabels.innerHTML = "";

    coords.forEach((c, idx) => {
      const circle = document.createElementNS(SVG_NS, "circle");
      circle.setAttribute("cx", c.x.toFixed(1));
      circle.setAttribute("cy", c.y.toFixed(1));
      circle.setAttribute("r", "5");
      circle.setAttribute("class", "chart-point");
      circle.addEventListener("pointerenter", () => updateReadout(campaign, idx));
      circle.addEventListener("click", () => updateReadout(campaign, idx));
      chartPointsGroup.appendChild(circle);

      const xText = document.createElementNS(SVG_NS, "text");
      xText.setAttribute("x", c.x.toFixed(1));
      xText.setAttribute("y", String(baselineY + 24));
      xText.setAttribute("text-anchor", idx === 0 ? "start" : idx === coords.length - 1 ? "end" : "middle");
      xText.setAttribute("class", "chart-axis-text");
      xText.textContent = campaign.points[idx].label;
      chartXLabels.appendChild(xText);
    });

    updateReadout(campaign, campaign.points.length - 1);
  }

  campaignTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      renderCampaign(tab.dataset.campaign);
    });
  });

  function scrubFromClientX(clientX) {
    if (!chartStage) return;
    const rect = chartStage.getBoundingClientRect();
    const relX = ((clientX - rect.left) / Math.max(1, rect.width)) * VIEW_W;
    const norm = Math.min(1, Math.max(0, (relX - PAD.left) / PLOT_W));
    const campaign = CAMPAIGNS[activeCampaignKey];
    const idx = Math.round(norm * (campaign.points.length - 1));
    if (idx !== activePointIdx) {
      updateReadout(campaign, idx);
    }
  }

  chartStage?.addEventListener("pointermove", (e) => scrubFromClientX(e.clientX));
  chartStage?.addEventListener("click", (e) => scrubFromClientX(e.clientX));
  chartStage?.addEventListener("keydown", (e) => {
    const campaign = CAMPAIGNS[activeCampaignKey];
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      updateReadout(campaign, Math.min(campaign.points.length - 1, activePointIdx + 1));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      updateReadout(campaign, Math.max(0, activePointIdx - 1));
    }
  });

  renderCampaign("kazi");

  /* ==========================================================================
     11. Contact Copy Email & Validated Mailto Form
     ========================================================================== */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const emailAddress = "s-30-2023612527@mkt.du.ac.bd";

  copyEmailBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      showToast("Email copied to clipboard");
    } catch (_) {
      showToast(emailAddress);
    }
  });

  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const topic = String(formData.get("topic") || "Collaboration").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !email.includes("@") || !message) {
      formStatus.textContent = "Please fill in your name, a valid email address, and a brief note.";
      formStatus.classList.add("is-error");
      return;
    }

    formStatus.classList.remove("is-error");
    formStatus.textContent = "Opening your email client with the drafted brief...";

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${topic} — ${name}`);
    const body = encodeURIComponent(`Hi Ak Azad,\n\n${message}\n\nBest,\n${name}\n(${email})`);
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    showToast("Email draft ready");
  });

  /* Current year */
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
