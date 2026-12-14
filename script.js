/* =========================================================
   Vivek Ramola — Portfolio
   Vanilla JS. No libraries.

   ►  EDIT YOUR CONTENT IN THE THREE BLOCKS BELOW:
      1. SITE        – showreel + hero preview video
      2. CATEGORIES  – filter buttons
      3. PROJECTS    – your project cards

   A video URL can be:
     • a file in this repo      →  "assets/videos/my-edit.mp4"
     • any direct MP4/WebM link →  "https://…/video.mp4"
     • a YouTube link           →  "https://www.youtube.com/watch?v=XXXXXXXXXXX"
                                   "https://youtu.be/XXXXXXXXXXX"  or a /shorts/ link
     • a Vimeo link             →  "https://vimeo.com/123456789"
   ========================================================= */

/* Placeholder clip bundled with the site (assets/videos/sample.mp4). Replace with your own videos. */
const SAMPLE_VIDEO = "assets/videos/sample.mp4";

/* 1 ─ SITE ------------------------------------------------ */
const SITE = {
  showreel: SAMPLE_VIDEO,           // big 16:9 player in the Showreel section
  showreelPoster: "assets/thumbnails/showreel-poster.svg",
  heroPreview: SAMPLE_VIDEO          // short muted loop in the hero frame (MP4/WebM only)
};

/* 2 ─ CATEGORIES (id → label shown on the filter button) -- */
const CATEGORIES = {
  reels:     "Reels & Short-Form",
  youtube:   "YouTube Long-Form",
  talking:   "Talking-Head",
  motion:    "Motion Graphics",
  cinematic: "Cinematic & Creative",
  brand:     "Brand & Promo"
};

/* 3 ─ PROJECTS ---------------------------------------------
   title       – card heading
   category    – one of the ids in CATEGORIES
   description – one or two short sentences
   thumbnail   – image path (JPG/PNG/WebP/SVG), ideally 1280×960 or 16:9
   video       – what plays when the card is clicked (see URL formats above)
   preview     – optional MP4/WebM that plays muted on hover (leave "" for none)
   format      – label on the thumbnail, e.g. "9:16" or "16:9"
   ---------------------------------------------------------- */
const PROJECTS = [
  {
    title: "Podcast Clip to Vertical Reel",
    category: "reels",
    description: "Long podcast footage cut into a punchy 9:16 reel with a hook-first open, word-by-word captions and sound-design accents.",
    thumbnail: "assets/thumbnails/reels.svg",
    video: SAMPLE_VIDEO,
    preview: SAMPLE_VIDEO,
    format: "9:16"
  },
  {
    title: "Kinetic Caption Explainer Reel",
    category: "reels",
    description: "Fast-paced educational reel with animated captions, B-roll cut-ins and zoom punch-ins on key lines.",
    thumbnail: "assets/thumbnails/reels.svg",
    video: SAMPLE_VIDEO,
    preview: SAMPLE_VIDEO,
    format: "9:16"
  },
  {
    title: "Long-Form YouTube Episode",
    category: "youtube",
    description: "Full YouTube edit with structured chapters, retention-minded cuts, on-screen text cards, B-roll and a clean audio mix.",
    thumbnail: "assets/thumbnails/youtube.svg",
    video: SAMPLE_VIDEO,
    preview: SAMPLE_VIDEO,
    format: "16:9"
  },
  {
    title: "Documentary-Style Video Essay",
    category: "youtube",
    description: "Narrative long-form edit combining archival-style B-roll, animated maps and lower thirds around a paced voice-over.",
    thumbnail: "assets/thumbnails/youtube.svg",
    video: SAMPLE_VIDEO,
    preview: SAMPLE_VIDEO,
    format: "16:9"
  },
  {
    title: "Studio Talking-Head Edit",
    category: "talking",
    description: "Multi-take talking-head video tightened for flow — retake cleanup, punch-in zooms, subtitles and branded lower thirds.",
    thumbnail: "assets/thumbnails/talking-head.svg",
    video: SAMPLE_VIDEO,
    preview: SAMPLE_VIDEO,
    format: "16:9"
  },
  {
    title: "Expert Tips Series Format",
    category: "talking",
    description: "A repeatable talking-head format for a tips series, with consistent caption styling, title cards and an end-screen CTA.",
    thumbnail: "assets/thumbnails/talking-head.svg",
    video: SAMPLE_VIDEO,
    preview: SAMPLE_VIDEO,
    format: "9:16"
  },
  {
    title: "Animated Title Sequence",
    category: "motion",
    description: "Kinetic-typography title sequence built in After Effects with timed transitions and custom easing.",
    thumbnail: "assets/thumbnails/motion.svg",
    video: SAMPLE_VIDEO,
    preview: SAMPLE_VIDEO,
    format: "16:9"
  },
  {
    title: "Explainer Motion Graphics",
    category: "motion",
    description: "Icon-led motion graphics explaining a process step by step, with clean shape animation and synced sound effects.",
    thumbnail: "assets/thumbnails/motion.svg",
    video: SAMPLE_VIDEO,
    preview: SAMPLE_VIDEO,
    format: "16:9"
  },
  {
    title: "Cinematic Travel Edit",
    category: "cinematic",
    description: "Music-driven travel edit with speed ramps, match cuts and a filmic color grade.",
    thumbnail: "assets/thumbnails/cinematic.svg",
    video: SAMPLE_VIDEO,
    preview: SAMPLE_VIDEO,
    format: "16:9"
  },
  {
    title: "Moody Color-Graded Short",
    category: "cinematic",
    description: "A short creative piece built on atmosphere — color grading, film-look texture and layered sound design.",
    thumbnail: "assets/thumbnails/cinematic.svg",
    video: SAMPLE_VIDEO,
    preview: SAMPLE_VIDEO,
    format: "2.39:1"
  },
  {
    title: "Product Promo Video",
    category: "brand",
    description: "Short promotional video for a product launch with motion-graphic callouts, on-beat cuts and a clear call to action.",
    thumbnail: "assets/thumbnails/brand.svg",
    video: SAMPLE_VIDEO,
    preview: SAMPLE_VIDEO,
    format: "16:9"
  },
  {
    title: "Social Ad Cutdowns",
    category: "brand",
    description: "One brand video versioned into ad-ready cutdowns for each placement, with captions and brand graphics.",
    thumbnail: "assets/thumbnails/brand.svg",
    video: SAMPLE_VIDEO,
    preview: SAMPLE_VIDEO,
    format: "4:5"
  }
];

/* =========================================================
   Nothing below needs editing for content changes.
   ========================================================= */
(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const escapeHTML = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Video URL → playable element ---------- */
  function parseVideo(url = "") {
    const yt = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/i);
    if (yt) {
      return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1&playsinline=1` };
    }
    const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
    if (vimeo) {
      return { kind: "iframe", src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&title=0&byline=0&portrait=0` };
    }
    return { kind: "video", src: url };
  }

  function createPlayer(url, { title = "Video", poster = "", className = "" } = {}) {
    const media = parseVideo(url);
    let el;
    if (media.kind === "iframe") {
      el = document.createElement("iframe");
      el.src = media.src;
      el.title = title;
      el.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
      el.allowFullscreen = true;
    } else {
      el = document.createElement("video");
      el.src = media.src;
      el.controls = true;
      el.autoplay = true;
      el.playsInline = true;
      el.preload = "auto";
      if (poster) el.poster = poster;
      el.setAttribute("aria-label", title);
    }
    if (className) el.className = className;
    return el;
  }

  /* ---------- Header: scrolled state, hide on scroll down ---------- */
  const header = $("#header");
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 20);
    const navOpen = document.body.classList.contains("nav-open");
    header.classList.toggle("is-hidden", !navOpen && y > 600 && y > lastY + 4);
    if (y < lastY - 4 || y < 600) header.classList.remove("is-hidden");
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  const nav = $("#nav");
  const navToggle = $("#navToggle");
  const setNav = (open) => {
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  navToggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setNav(false); navToggle.focus(); }
  });
  window.matchMedia("(min-width: 961px)").addEventListener("change", (e) => { if (e.matches) setNav(false); });

  /* ---------- Active nav link ---------- */
  const navLinks = $$(".nav__link");
  // include the hero so no link stays highlighted after scrolling back to the top
  const sections = [$("#top"), ...navLinks.map((a) => $(a.getAttribute("href")))].filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => {
          const active = a.getAttribute("href") === `#${entry.target.id}`;
          a.classList.toggle("is-active", active);
          if (active) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Scroll reveal ---------- */
  const revealObserver = ("IntersectionObserver" in window && !reduceMotion)
    ? new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const t = entry.target;
          (t.matches("[data-reveal]") ? [t] : $$(":scope > [data-reveal]", t)).forEach((el) => el.classList.add("is-in"));
          obs.unobserve(t);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;
  // "up" reveals sit inside an overflow:hidden mask, so watch the mask instead of the clipped element
  const reveal = (els) => els.forEach((el) => {
    if (!revealObserver) return el.classList.add("is-in");
    revealObserver.observe(el.dataset.reveal === "up" ? el.parentElement : el);
  });
  reveal($$("[data-reveal]"));

  /* ---------- Hero preview loop + running timecode ---------- */
  const heroVideo = $("#heroVideo");
  const heroTC = $("#heroTimecode");
  if (heroVideo && SITE.heroPreview && parseVideo(SITE.heroPreview).kind === "video") {
    heroVideo.src = SITE.heroPreview;
    if (!reduceMotion) {
      heroVideo.autoplay = true;
      heroVideo.play().catch(() => {});
    }
    // Pause the loop while off-screen to save CPU/battery
    if ("IntersectionObserver" in window && !reduceMotion) {
      new IntersectionObserver(([e]) => { e.isIntersecting ? heroVideo.play().catch(() => {}) : heroVideo.pause(); })
        .observe(heroVideo);
    }
  }
  if (heroTC) {
    const FPS = 25;
    const pad = (n) => String(n).padStart(2, "0");
    const start = performance.now();
    const tick = (now) => {
      const t = heroVideo && !heroVideo.paused && heroVideo.currentTime ? heroVideo.currentTime : (now - start) / 1000;
      const f = Math.floor((t % 1) * FPS);
      const s = Math.floor(t);
      heroTC.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`;
      if (!reduceMotion) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Showreel player ---------- */
  const player = $("#showreelPlayer");
  const playBtn = $("#showreelPlay");
  if (player && playBtn) {
    const poster = $(".player__poster", player);
    if (SITE.showreelPoster && poster) poster.src = SITE.showreelPoster;
    playBtn.addEventListener("click", () => {
      const el = createPlayer(SITE.showreel, { title: "Vivek Ramola — Showreel", poster: SITE.showreelPoster, className: "player__media" });
      player.appendChild(el);
      player.classList.add("is-playing");
      if (el.tagName === "VIDEO") { el.play().catch(() => {}); el.focus(); }
    });
  }

  /* ---------- Projects: filters + cards ---------- */
  const grid = $("#workGrid");
  const filtersEl = $("#filters");

  const counts = PROJECTS.reduce((acc, p) => ((acc[p.category] = (acc[p.category] || 0) + 1), acc), {});

  function renderFilters() {
    const items = [["all", "All Work", PROJECTS.length], ...Object.entries(CATEGORIES).map(([id, label]) => [id, label, counts[id] || 0])];
    filtersEl.innerHTML = items
      .filter(([id, , n]) => id === "all" || n > 0)
      .map(([id, label, n]) =>
        `<button class="filter" type="button" data-filter="${id}" aria-pressed="${id === "all"}">${escapeHTML(label)}<sup>${n}</sup></button>`)
      .join("");
  }

  function renderProjects() {
    grid.innerHTML = PROJECTS.map((p, i) => {
      const cat = CATEGORIES[p.category] || p.category;
      return `
      <article class="card" data-category="${escapeHTML(p.category)}" data-index="${i}">
        <button class="card__media" type="button" aria-label="Play video: ${escapeHTML(p.title)}">
          <img src="${escapeHTML(p.thumbnail)}" alt="" loading="lazy" decoding="async" width="1280" height="960">
          ${p.preview && finePointer && !reduceMotion ? `<video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>` : ""}
          ${p.format ? `<span class="card__format">${escapeHTML(p.format)}</span>` : ""}
          <span class="card__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
        </button>
        <div class="card__body">
          <p class="card__cat">${escapeHTML(cat)}</p>
          <h3 class="card__title">${escapeHTML(p.title)}</h3>
          <p class="card__desc">${escapeHTML(p.description)}</p>
        </div>
      </article>`;
    }).join("");
  }

  function applyFilter(id) {
    $$(".filter", filtersEl).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === id)));
    let n = 0;
    $$(".card", grid).forEach((card) => {
      const show = id === "all" || card.dataset.category === id;
      card.hidden = !show;
      if (show) {
        // restart entry animation with a small stagger
        card.style.animation = "none";
        void card.offsetWidth;
        card.style.animation = "";
        card.style.setProperty("--d", `${Math.min(n, 8) * 0.06}s`);
        n++;
      }
    });
  }

  if (grid && filtersEl) {
    renderFilters();
    renderProjects();
    $$(".card", grid).forEach((c, i) => c.style.setProperty("--d", `${(i % 3) * 0.08}s`));

    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter");
      if (btn) applyFilter(btn.dataset.filter);
    });

    // Hover previews (desktop only; video is fetched only on first hover)
    grid.addEventListener("mouseover", (e) => {
      const media = e.target.closest(".card__media");
      if (!media || media.contains(e.relatedTarget)) return;
      const card = media.closest(".card");
      const vid = $("video", media);
      if (!vid) return;
      const p = PROJECTS[card.dataset.index];
      if (!vid.src) vid.src = p.preview;
      vid.currentTime = 0;
      vid.play().then(() => card.classList.add("is-previewing")).catch(() => {});
    });
    grid.addEventListener("mouseout", (e) => {
      const media = e.target.closest(".card__media");
      if (!media || media.contains(e.relatedTarget)) return;
      const vid = $("video", media);
      media.closest(".card").classList.remove("is-previewing");
      if (vid) vid.pause();
    });

    grid.addEventListener("click", (e) => {
      const media = e.target.closest(".card__media");
      if (media) openModal(PROJECTS[media.closest(".card").dataset.index], media);
    });
  }

  /* ---------- Video modal (native <dialog>) ---------- */
  const modal = $("#videoModal");
  const modalMedia = $("#modalMedia");
  let lastTrigger = null;

  function openModal(project, trigger) {
    if (!project || !modal) return;
    lastTrigger = trigger;
    $("#modalTitle").textContent = project.title;
    $("#modalCat").textContent = CATEGORIES[project.category] || "";
    modal.dataset.ratio = project.format === "9:16" ? "9:16" : "16:9";
    modalMedia.replaceChildren(createPlayer(project.video, { title: project.title, poster: project.thumbnail }));
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    if (!modal) return;
    if (typeof modal.close === "function" && modal.open) modal.close(); else modal.removeAttribute("open");
  }
  if (modal) {
    $("#modalClose").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); }); // backdrop click
    modal.addEventListener("close", () => {
      modalMedia.replaceChildren(); // stops playback
      document.body.style.overflow = "";
      if (lastTrigger) lastTrigger.focus();
    });
  }

  /* ---------- Process timeline progress ---------- */
  const timeline = $("#timeline");
  if (timeline) {
    const bar = $(".timeline__progress", timeline);
    const steps = $$(".step", timeline);
    const vertical = window.matchMedia("(max-width: 720px)");
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the timeline enters the lower part of the screen, 1 when it reaches the upper part
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height + vh * 0.35)));
      bar.style.setProperty("--p", p.toFixed(3));
      steps.forEach((s, i) => {
        const threshold = vertical.matches
          ? (s.offsetTop + 8) / r.height
          : i / steps.length + 0.02;
        s.classList.toggle("is-active", p >= threshold);
      });
    };
    const onTLScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onTLScroll, { passive: true });
    window.addEventListener("resize", onTLScroll);
    update();
  }

  /* ---------- Contact form (mailto) ----------
     Opens the visitor's email app with the message pre-filled.
     To receive messages without an email app, see README → "Contact form". */
  const form = $("#contactForm");
  const note = $("#formNote");
  const EMAIL_TO = "vivekramola119@gmail.com";

  function setError(field, msg) {
    const wrap = field.closest(".field");
    let err = $(".field__error", wrap);
    wrap.classList.toggle("is-invalid", !!msg);
    field.setAttribute("aria-invalid", msg ? "true" : "false");
    if (msg) {
      if (!err) {
        err = document.createElement("p");
        err.className = "field__error";
        err.id = `${field.id}-error`;
        wrap.appendChild(err);
        field.setAttribute("aria-describedby", err.id);
      }
      err.textContent = msg;
    } else if (err) {
      err.remove();
      field.removeAttribute("aria-describedby");
    }
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.elements.name;
      const email = form.elements.email;
      const details = form.elements.details;
      let firstBad = null;

      const checks = [
        [name, name.value.trim() ? "" : "Please enter your name."],
        [email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? "" : "Please enter a valid email address."],
        [details, details.value.trim().length >= 10 ? "" : "Tell me a little about the project (at least 10 characters)."]
      ];
      checks.forEach(([f, msg]) => { setError(f, msg); if (msg && !firstBad) firstBad = f; });
      if (firstBad) { firstBad.focus(); return; }

      const subject = `Project enquiry from ${name.value.trim()}`;
      const body = `Name: ${name.value.trim()}\nEmail: ${email.value.trim()}\n\nProject details:\n${details.value.trim()}`;
      window.location.href = `mailto:${EMAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      note.textContent = "Your email app should open with the message ready — just hit send. If nothing opened, email vivekramola119@gmail.com directly.";
      note.classList.add("is-success");
    });

    form.addEventListener("input", (e) => {
      if (e.target.closest(".field.is-invalid")) setError(e.target, "");
    });
  }

  /* ---------- Placeholder social links ---------- */
  $$("[data-placeholder]").forEach((a) => {
    if (a.getAttribute("href") === "#") {
      a.addEventListener("click", (e) => e.preventDefault());
      a.title = "Profile link coming soon";
    }
  });
})();
