/* TONGXIN / VISUAL ARCHIVE 2027 — home field terminal + archive player */
(() => {
  "use strict";

  const TOTAL = 19;
  const pad = (n) => String(n).padStart(2, "0");
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // Seven moon phases are embedded in the document once and shared by the intro and the cursor.
  const MOON_PHASE_DATA = (Array.isArray(window.__MOON_PHASE_DATA) && window.__MOON_PHASE_DATA.length === 7)
    ? window.__MOON_PHASE_DATA
    : Array.from({ length: 7 }, (_, i) => `assets/home/moon-phase-${pad(i + 1)}.webp`);
  $$(".moon-eye__moon-img").forEach((img) => {
    const index = Number(img.dataset.phase);
    if (MOON_PHASE_DATA[index]) img.src = MOON_PHASE_DATA[index];
  });

  const SLIDES = [
    { title: "COVER",                 sub: "VISUAL ARCHIVE / 2027" },
    { title: "PROFILE",               sub: "ABOUT / INDEX" },
    { title: "PART 01 / SCULPT",      sub: "CHAPTER" },
    { title: "SCULPT",                sub: "HEART / SKULL" },
    { title: "TLP-03 / KEY VISUAL",   sub: "POSTER" },
    { title: "RESEARCH",              sub: "PROCESS PLATES" },
    { title: "UE / ENVIRONMENT",      sub: "APPENDIX" },
    { title: "BLENDER / MOTION",      sub: "2 STUDIES" },
    { title: "BRAND / IDENTITY",      sub: "THE FOREST BISTRO" },
    { title: "SYSTEM / APPLICATIONS", sub: "BRAND SYSTEM" },
    { title: "PART 02 / ILLUSTRATION", sub: "CHAPTER" },
    { title: "CHARACTERS",            sub: "DIGITAL PAINTING" },
    { title: "FAN ART / SEPHIROTH",   sub: "SERIES 04" },
    { title: "PART 03 / VISUAL & RENDER", sub: "CHAPTER" },
    { title: "PROJECT 01 / TLP-03",   sub: "第三月相" },
    { title: "FOUR ACTS",             sub: "OBSERVATION → RECURRENCE" },
    { title: "RENDER",                sub: "AFTER EFFECTS / 4K" },
    { title: "CONCEPTS",              sub: "AI STUDIES / 2026" },
    { title: "CONTACT",               sub: "THANK YOU" }
  ];

  const FIELDS = {
    sculpt: {
      no: "01",
      name: "SCULPT",
      fieldLabel: "FIELD 01 / SCULPT",
      fieldMetric: "15.475 MP / 06 SUBTOOLS",
      kicker: "SPECIMEN / ZBRUSH",
      title: "HEART / SKULL",
      body: "心形外轮廓、骷髅与坐像。6 个分件，DynaMesh，保留高模细节。",
      desc: "从线稿到高模，心形、骷髅与坐像保留同一套比例；ZBrush 15.475 MP，6 个分件。",
      metrics: [
        { n: "15.475", u: "MP", s: "HEART" },
        { n: "06", u: "SUBTOOLS", s: "DYNEMESH" },
        { n: "11.512", u: "MIL", s: "VERTICES" }
      ],
      enterCode: "FIELD 01",
      page: 2,
      galleryPage: 4,
      image: "assets/home/sculpt.webp"
    },
    illustration: {
      no: "02",
      name: "ILLUSTRATION",
      fieldLabel: "FIELD 02 / ILLUSTRATION",
      fieldMetric: "04 CHARACTERS / 04 FAN ART",
      kicker: "SPECIMEN / DIGITAL PAINTING",
      title: "CHARACTER SERIES",
      body: "角色插画、同人与月亮主题系列；从线稿到上色，独立完成氛围与版式。",
      desc: "角色插画、同人与一组月亮主题的系列画；线稿、上色、氛围与版式均为独立完成。",
      metrics: [
        { n: "04", u: "CHARACTERS", s: "PRIMARY" },
        { n: "08", u: "PAINTINGS", s: "FAN ART" },
        { n: "2025", u: "—", s: "2027" }
      ],
      enterCode: "FIELD 02",
      page: 10,
      galleryPage: 12,
      image: "assets/home/illustration.webp"
    },
    visual: {
      no: "03",
      name: "VISUAL & RENDER",
      fieldLabel: "FIELD 03 / VISUAL & RENDER",
      fieldMetric: "04 ACTS / 4298×2160 / 60 FPS",
      kicker: "PROJECT 01 / TLP-03",
      title: "第三月相",
      body: "四幕交互影像装置。ZBrush 分件高模、Blender 分层渲染、After Effects 合成。",
      desc: "《第三月相》：以月相为时间刻度的四幕交互影像装置；视觉、模型与合成为一体。",
      metrics: [
        { n: "04", u: "ACTS", s: "OBSERVATION" },
        { n: "4298", u: "×2160", s: "4K60" },
        { n: "20", u: "s", s: "MOON BELT" }
      ],
      enterCode: "FIELD 03",
      page: 13,
      galleryPage: 5,
      image: "assets/home/visual.webp"
    },
    graphic: {
      no: "04",
      name: "GRAPHIC DESIGN",
      fieldLabel: "FIELD 04 / GRAPHIC DESIGN",
      fieldMetric: "15 IMAGES / LOGO / PACKAGING / UI",
      kicker: "SPECIMEN / THE FOREST BISTRO",
      title: "THE FOREST BISTRO",
      body: "品牌识别系统：树形标志、衬线字标、苔绿 / 奶油色配色，延伸到菜单、包装、空间导视与移动端界面。",
      desc: "The Forest Bistro 品牌视觉：从标志、字体、色彩到包装、空间与移动端界面，一套完整的自然餐厅品牌识别。",
      metrics: [
        { n: "15", u: "IMAGES", s: "BRAND SYSTEM" },
        { n: "02", u: "PAGES", s: "P.09—10" },
        { n: "2025", u: "—", s: "IDENTITY" }
      ],
      enterCode: "FIELD 04",
      page: 8,
      galleryPage: 9,
      image: "assets/home/brand.webp"
    },
    motion: {
      no: "05",
      name: "MOTION",
      fieldLabel: "FIELD 05 / MOTION",
      fieldMetric: "3 FILMS / 2'14'' REEL / 4K60",
      kicker: "SELECTED / MOTION",
      title: "MOTION STUDIES",
      body: "2'14'' 作品集演示、20s 月相带与 2.8s 细胞分裂；Blender 渲染与 After Effects 合成。",
      desc: "作品集演示视频、月相带与细胞分裂；动态影像、渲染与 4K 合成。",
      metrics: [
        { n: "03", u: "FILMS", s: "MOTION" },
        { n: "2'14''", u: "REEL", s: "SELECTED" },
        { n: "4K60", u: "—", s: "COMPOSITE" }
      ],
      enterCode: "FIELD 05",
      page: 7,
      galleryPage: 8,
      image: "assets/home/motion.webp"
    }
  };

  const RESUMES = {
    character: { preview: "assets/resume/resume-character.webp?v=20261231n", pdf: "assets/resume/resume-character.pdf?v=20261231n" },
    lighting: { preview: "assets/resume/resume-lighting.webp?v=20261231n", pdf: "assets/resume/resume-lighting.pdf?v=20261231n" },
    interactive: { preview: "assets/resume/resume-interactive.webp?v=20261231n", pdf: "assets/resume/resume-interactive.pdf?v=20261231n" },
    art: { preview: "assets/resume/resume-art.webp?v=20261231n", pdf: "assets/resume/resume-art.pdf?v=20261231n" }
  };

  const VIDEOS = {
    reel: {
      eyebrow: "SELECTED WORK / MOTION",
      title: "MOTION REEL",
      sub: "作品集演示视频 / 2025 — 2027",
      meta: "2'14'' / 1080p / 30 fps",
      source: "assets/video/source/reel-source.mp4",
      poster: "assets/slides/01.webp?v=20261231b"
    },
    moon: {
      eyebrow: "BLENDER / STUDY 01",
      title: "MOON PHASE BELT",
      sub: "月相带 / 7 phases / 4096 × 1756",
      meta: "20 s / 4096 × 1756 / 24 fps",
      source: "assets/video/source/moon-source.mp4",
      poster: "assets/slides/08.webp?v=20261231b"
    },
    cluster: {
      eyebrow: "BLENDER / STUDY 02",
      title: "CELL DIVISION",
      sub: "细胞分裂 / 蓝色核心 / 1080p",
      meta: "2.8 s / 1080p / 30 fps",
      source: "assets/video/source/cluster-source.mp4",
      poster: "assets/slides/08.webp?v=20261231b"
    }
  };

  const home = $("#home");
  const intro = $("#intro");
  const introWord = $("#introWord");
  const introSub = $("#introSub");
  const introMoon = $("#introMoon");
  const introMoonInitialSrc = MOON_PHASE_DATA[3];
  introMoon.src = introMoonInitialSrc;
  const introSkip = $("#introSkip");
  const layersEl = $("#layers");
  const thumbsEl = $("#thumbs");
  const indexGrid = $("#indexGrid");
  const hotspots = $("#hotspots");
  const stage = $("#stage");
  const stageWrap = $("#stageWrap");
  const progressFill = $("#progressFill");
  const currentNo = $("#currentNo");
  const currentTitle = $("#currentTitle");
  const stripCurrent = $("#stripCurrent");
  const loader = $("#loader");
  const loaderBar = $("#loaderBar");
  const loaderText = $("#loaderText");
  const loaderPercent = $("#loaderPercent");
  const hint = $("#hint");
  const indexOverlay = $("#indexOverlay");
  const videoOverlay = $("#videoOverlay");
  const imageOverlay = $("#imageOverlay");
  const videoSourceLink = $("#videoSourceLink");
  const imageViewer = $("#imageViewer");
  const imageTitle = $("#imageTitle");
  const imageSub = $("#imageSub");
  const imageEyebrow = $("#imageEyebrow");
  const imageMeta = $("#imageMeta");
  const imageOriginal = $("#imageOriginal");
  const imageThumbs = $("#imageThumbs");
  const resumeOverlay = $("#resumeOverlay");
  const resumeImage = $("#resumeImage");
  const resumeOpen = $("#resumeOpen");
  const resumeTabs = $$(".resume-tab");
  const videoPlayer = $("#videoPlayer");
  const videoTitle = $("#videoTitle");
  const videoEyebrow = $("#videoEyebrow");
  const videoSub = $("#videoSub");
  const videoMeta = $("#videoMeta");
  const moonEye = $("#moonEye");
  const cursorCoords = $("#cursorCoords");
  const homeClock = $("#homeClock");
  const enterBtn = $("#enterBtn");

  const PRELOAD = [
    "assets/home/sculpt.webp",
  ];
  const resumePreloads = new Map();

  let current = 0;
  let currentField = "sculpt";
  let loaded = 0;
  let booted = false;
  let wheelLocked = false;
  let touchStartX = null;
  let touchStartY = null;
  let focusBeforeIndex = null;
  let focusBeforeVideo = null;
  let focusBeforeImage = null;
  let focusBeforeResume = null;
  let suppressStageClick = false;
  let imageGallery = [];
  let imageGalleryIndex = 0;
  let imageBaseMeta = "";
  let introTimer = null;
  let introEndTimer = null;
  let introPhaseTimer = null;
  let deckReady = false;
  let playerImagesReady = false;
  let homeReady = false;
  let launchPrefetchStarted = false;
  let resumeWarmStarted = false;
  let homeTexturesOn = false;

  function slideSrc(i) { return `assets/slides/${pad(i + 1)}.webp?v=20261231n`; }
  function thumbSrc(i) { return `assets/thumbs/${pad(i + 1)}.webp?v=20261231n`; }

  /* ---------------- preload ---------------- */
  function boot() {
    if (booted) return;
    booted = true;
    window.__archiveBooted = true;
    loaded = PRELOAD.length;
    updateLoader();
    init();
  }

  PRELOAD.forEach((src) => {
    let finished = false;
    const img = new Image();
    const finish = () => {
      if (finished || booted) return;
      finished = true;
      loaded += 1;
      updateLoader();
      if (loaded === PRELOAD.length) boot();
    };
    img.onload = finish;
    img.onerror = finish;
    window.setTimeout(finish, 3500);
    img.fetchPriority = "low";
    img.src = src;
  });

  // Start the default resume preview as soon as the inline script runs.
  preloadResumePreview("character");

  // Do not gate the whole site on image timing; the loader is a brief intro, not a blocker.
  window.setTimeout(boot, 650);

  // A transient CDN / mobile-network failure should not leave a permanent hole.
  document.addEventListener("error", (event) => {
    const img = event.target;
    if (!img || img.tagName !== "IMG") return;
    const src = img.getAttribute("src");
    if (!src || img.dataset.retry === "1" || src.startsWith("data:")) return;
    img.dataset.retry = "1";
    const url = new URL(src, window.location.href);
    url.searchParams.set("retry", Date.now());
    img.src = url.href;
  }, true);

  function updateLoader() {
    const percent = Math.round((loaded / PRELOAD.length) * 100);
    loaderBar.style.width = `${percent}%`;
    loaderPercent.textContent = pad(percent);
    loaderText.textContent = percent >= 100 ? "READY" : `ASSETS ${pad(loaded)} / ${pad(PRELOAD.length)}`;
  }

  function init() {
    initDeck();
    initHome();
    applyRoute();
    applyQuery();
    window.setTimeout(maybePlayIntro, 760);
    prefetchLaunchAssets();
    requestAnimationFrame(() => loader.classList.add("is-done"));
    setTimeout(() => loader.setAttribute("hidden", ""), 700);
    setTimeout(() => {
      hint.classList.add("is-gone");
      setTimeout(() => hint.setAttribute("hidden", ""), 600);
    }, 7000);

    const warmResume = () => preloadResumePreview("character");
    ["homeResumeBtn", "resumeBtn"].forEach((id) => {
      const button = $("#" + id);
      if (!button) return;
      button.addEventListener("pointerenter", warmResume, { passive: true });
      button.addEventListener("focus", warmResume);
    });
    if (enterBtn) {
      const warmEnter = () => {
        ensureSlideImage(FIELDS[currentField].page);
      };
      enterBtn.addEventListener("pointerenter", warmEnter, { passive: true });
      enterBtn.addEventListener("focus", warmEnter);
    }
    $$('a[href^="#p"]').forEach((link) => {
      const warmLink = () => {
        const match = link.getAttribute("href").match(/p(\d+)/);
        if (match) ensureSlideImage(Number(match[1]) - 1);
      };
      link.addEventListener("pointerenter", warmLink, { passive: true });
      link.addEventListener("focus", warmLink);
    });
    const fieldTextures = {
      sculpt: "assets/textures/topo.webp",
      illustration: "assets/textures/halftone.webp",
      graphic: "assets/textures/halftone.webp",
      visual: "assets/textures/concentric.webp",
      motion: "assets/textures/concentric.webp"
    };
    $$(".field-btn").forEach((button) => {
      const mode = button.dataset.mode;
      const field = FIELDS[mode];
      if (!field) return;
      const warmField = () => {
        const preview = new Image();
        preview.decoding = "async";
        preview.src = field.image;
        const texture = fieldTextures[mode];
        if (texture) {
          const tex = new Image();
          tex.decoding = "async";
          tex.src = texture;
        }
        ensureSlideImage(field.page);
      };
      button.addEventListener("pointerenter", warmField, { passive: true });
      button.addEventListener("focus", warmField);
    });
    resumeTabs.forEach((button) => {
      const tab = button.dataset.resume;
      if (!tab) return;
      const warmTab = () => preloadResumePreview(tab);
      button.addEventListener("pointerenter", warmTab, { passive: true });
      button.addEventListener("focus", warmTab);
    });
  }

  function hydratePlayerImages() {
    if (playerImagesReady) return;
    playerImagesReady = true;
    $$(".thumb img[data-src], .index-card img[data-src]").forEach((img) => {
      if (!img.hasAttribute("src")) img.src = img.dataset.src;
    });
  }

  function preloadResumePreview(key) {
    const src = RESUMES[key];
    if (!src) return null;
    if (resumePreloads.has(key)) return resumePreloads.get(key);
    const img = new Image();
    img.decoding = "async";
    img.src = src.preview;
    resumePreloads.set(key, img);
    return img;
  }

  function warmOtherResumes(activeKey) {
    if (resumeWarmStarted) return;
    resumeWarmStarted = true;
    Object.keys(RESUMES).forEach((key) => {
      if (key !== activeKey) preloadResumePreview(key);
    });
  }

  function prefetchLaunchAssets() {
    if (launchPrefetchStarted) return;
    launchPrefetchStarted = true;
    const params = new URLSearchParams(window.location.search);
    if (params.has("video") || params.has("image") || params.has("resume") || params.has("index") || currentView() !== "home") return;
    if (!resumeOverlay.hidden || !videoOverlay.hidden || !imageOverlay.hidden || !indexOverlay.hidden) return;
    const resumeImg = preloadResumePreview("character");
    const slideImg = ensureSlideImage(FIELDS[currentField].page);
    whenImagesReady([resumeImg, slideImg], () => {
      const coverImg = ensureSlideImage(0);
      whenImagesReady([coverImg], () => window.setTimeout(enableHomeTextures, 120));
    });
  }

  function whenImagesReady(images, callback) {
    const list = images.filter(Boolean);
    let remaining = list.length;
    if (!remaining) { callback(); return; }
    let called = false;
    const done = () => {
      if (called) return;
      called = true;
      callback();
    };
    list.forEach((img) => {
      if (img.complete) {
        remaining -= 1;
        if (remaining === 0) done();
        return;
      }
      const one = () => {
        remaining -= 1;
        if (remaining === 0) done();
      };
      img.addEventListener("load", one, { once: true });
      img.addEventListener("error", one, { once: true });
    });
  }

  function enableHomeTextures() {
    if (homeTexturesOn || currentView() !== "home") return;
    homeTexturesOn = true;
    home.classList.add("textures-on");
  }

  function initDeck() {
    if (deckReady) return;
    deckReady = true;

    SLIDES.forEach((slide, i) => {
      const layer = document.createElement("div");
      layer.className = "slide-layer";
      layer.dataset.index = i;
      const img = document.createElement("img");
      img.dataset.src = slideSrc(i);
      img.alt = `Portfolio sheet ${pad(i + 1)} — ${slide.title}`;
      img.draggable = false;
      img.decoding = "async";
      layer.appendChild(img);
      layersEl.appendChild(layer);

      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = "thumb";
      thumb.dataset.index = i;
      thumb.setAttribute("aria-label", `第 ${i + 1} 页：${slide.title}`);
      thumb.innerHTML = `<img data-src="${thumbSrc(i)}" alt="" draggable="false" decoding="async"><span>${pad(i + 1)}</span>`;
      thumb.addEventListener("click", () => go(i));
      thumbsEl.appendChild(thumb);

      const card = document.createElement("button");
      card.type = "button";
      card.className = "index-card";
      card.dataset.index = i;
      card.innerHTML = `
        <img data-src="${thumbSrc(i)}" alt="" draggable="false" decoding="async">
        <span class="card-meta">
          <span class="card-no">${pad(i + 1)}</span>
          <span class="card-title">${slide.title}</span>
        </span>`;
      card.addEventListener("click", () => {
        closeIndex();
        enterPlayer(i);
      });
      indexGrid.appendChild(card);
    });
  }

  function initHome() {
    if (homeReady) return;
    homeReady = true;
    setField(currentField);
    updateClock();
    setInterval(updateClock, 30000);
  }

  /* ---------------- home ---------------- */
  function setField(mode) {
    if (!FIELDS[mode]) return;
    currentField = mode;
    const field = FIELDS[mode];
    home.dataset.field = mode;

    $$(".artifact-media img").forEach((img) => {
      const active = img.dataset.field === mode;
      if (active && img.dataset.src && !img.hasAttribute("src")) img.src = img.dataset.src;
      img.classList.toggle("is-active", active);
    });
    $$(".field-btn").forEach((button) => {
      const active = button.dataset.mode === mode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });

    $("#homeDesc").textContent = field.desc;
    $("#homeMetrics").innerHTML = field.metrics.map((m) => `
      <div><strong>${m.n}</strong><span>${m.u}</span><small>${m.s}</small></div>
    `).join("");
    $("#fieldLabel").textContent = field.fieldLabel;
    $("#fieldMetric").textContent = field.fieldMetric;
    $("#artifactKicker").textContent = field.kicker;
    $("#artifactTitle").textContent = field.title;
    $("#artifactBody").textContent = field.body;
    $("#artIndex").textContent = field.no;
    $("#enterCode").textContent = field.enterCode;
  }

  function openFieldImage() {
    const field = FIELDS[currentField];
    const originals = window.PAGE_ORIGINALS && window.PAGE_ORIGINALS[field.galleryPage];
    openImage({
      images: originals && originals.length ? originals : [{ src: field.image }],
      title: field.title,
      eyebrow: "FIELD TERMINAL / ORIGINAL WORKS",
      sub: field.fieldLabel,
      meta: field.fieldLabel,
      alt: field.title
    });
  }

  /* ---------------- motion intro ---------------- */
  function maybePlayIntro() {
    const params = new URLSearchParams(window.location.search);
    if (currentView() !== "home" || params.has("video") || params.has("index") || params.has("resume") || params.has("image") || params.get("intro") === "0" || reduceMotion) {
      if (currentView() === "home") window.setTimeout(enableHomeTextures, 600);
      return;
    }
    if (introTimer || !intro.hidden) return;

    const hero = document.querySelector(".intro-light-hero img");
    if (hero && (!hero.complete || !hero.naturalWidth)) {
      if (!hero.dataset.waiting) {
        hero.dataset.waiting = "1";
        hero.addEventListener("load", () => {
          delete hero.dataset.waiting;
          maybePlayIntro();
        }, { once: true });
      }
      return;
    }
    if (hero && hero.dataset.decoding) return;
    if (hero && hero.decode && hero.dataset.decoded !== "1") {
      const finishDecode = () => {
        delete hero.dataset.decoding;
        hero.dataset.decoded = "1";
        maybePlayIntro();
      };
      hero.dataset.decoding = "1";
      hero.decode().then(finishDecode, finishDecode);
      return;
    }

    let phaseIndex = 3;
    let finished = false;
    intro.hidden = false;
    intro.classList.remove("is-space", "is-leaving", "is-whitefade");
    introWord.textContent = "TONGXIN";
    introWord.classList.remove("is-long", "is-on");
    introSub.textContent = "VISUAL ARCHIVE / 2027";
    introMoon.src = introMoonInitialSrc;
    document.body.classList.add("has-overlay");

    introPhaseTimer = window.setInterval(() => {
      phaseIndex = (phaseIndex + 1) % 7;
      introMoon.src = MOON_PHASE_DATA[phaseIndex];
    }, 240);

    window.setTimeout(() => intro.classList.add("is-whitefade"), 280);

    introTimer = window.setTimeout(() => {
      intro.classList.add("is-space");
      window.setTimeout(() => introWord.classList.add("is-on"), 240);
    }, 2580);

    function finishIntro() {
      if (finished) return;
      finished = true;
      window.clearTimeout(introTimer);
      window.clearTimeout(introEndTimer);
      window.clearInterval(introPhaseTimer);
      introTimer = null;
      introEndTimer = null;
      introPhaseTimer = null;
      intro.classList.add("is-leaving");
      document.body.classList.remove("has-overlay");
      enableHomeTextures();
      window.setTimeout(() => intro.setAttribute("hidden", ""), 600);
    }

    introEndTimer = window.setTimeout(finishIntro, 5300);
  }

  function skipIntro() {
    if (intro.hidden) return;
    intro.classList.add("is-leaving");
    document.body.classList.remove("has-overlay");
    enableHomeTextures();
    window.clearTimeout(introTimer);
    window.clearTimeout(introEndTimer);
    window.clearInterval(introPhaseTimer);
    introTimer = null;
    introEndTimer = null;
    introPhaseTimer = null;
    window.setTimeout(() => intro.setAttribute("hidden", ""), 600);
  }

  function updateClock() {
    if (!homeClock) return;
    const now = new Date();
    homeClock.textContent = now.toLocaleTimeString("zh-CN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
  }

  /* ---------------- view / routing ---------------- */
  function currentView() { return document.body.dataset.view === "player" ? "player" : "home"; }

  function setView(view) {
    document.body.dataset.view = view;
    moonEye.classList.remove("is-on", "is-hovering", "is-blinking");
    document.body.classList.remove("cursor-on");
    if (view === "home") {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      hydratePlayerImages();
    }
  }

  function applyRoute() {
    const route = readRoute();
    if (route.view === "player") {
      current = route.index;
      setView("player");
      paint();
    } else {
      setView("home");
      writeRoute("home");
    }
  }

  function applyQuery() {
    const params = new URLSearchParams(window.location.search);
    const field = params.get("field");
    if (field && FIELDS[field]) setField(field);

    if (params.get("index") === "1") {
      enterPlayer(0);
      setTimeout(openIndex, 420);
    }

    const video = params.get("video");
    if (video && VIDEOS[video]) {
      setTimeout(() => openVideo(video), 260);
    }

    const resume = params.get("resume");
    if (resume && RESUMES[resume]) {
      setTimeout(() => openResume(resume), 260);
    }

    if (params.get("image") === "1") {
      setTimeout(() => {
        if (currentView() === "player") openSlideImage();
        else openFieldImage();
      }, 260);
    }
  }

  function readRoute() {
    const match = window.location.hash.match(/p(\d{1,2})/i);
    if (match) {
      const n = Number(match[1]) - 1;
      if (n >= 0 && n < TOTAL) return { view: "player", index: n };
    }
    return { view: "home" };
  }

  function writeRoute(view) {
    const next = view === "player" ? `#p${pad(current + 1)}` : "#home";
    if (window.location.hash !== next) {
      window.history.replaceState(null, "", next);
    }
  }

  function enterPlayer(index) {
    if (!deckReady) return;
    current = Math.max(0, Math.min(TOTAL - 1, index));
    setView("player");
    paint();
  }

  function goHome() {
    closeVideo();
    closeIndex();
    setView("home");
    writeRoute("home");
    enableHomeTextures();
  }

  /* ---------------- player ---------------- */
  function ensureSlideImage(index) {
    const layer = layersEl.children[index];
    if (!layer) return null;
    const img = layer.querySelector("img");
    if (!layer.style.backgroundImage) layer.style.backgroundImage = `url("${thumbSrc(index)}")`;
    if (img && img.dataset.src && !img.hasAttribute("src")) img.src = img.dataset.src;
    return img;
  }

  function paint() {
    ensureSlideImage(current);
    ensureSlideImage(current - 1);
    ensureSlideImage(current + 1);

    $$(".slide-layer").forEach((layer, i) => {
      const active = i === current;
      layer.classList.toggle("is-active", active);
      layer.setAttribute("aria-hidden", active ? "false" : "true");
    });

    $$(".thumb").forEach((thumb, i) => {
      const active = i === current;
      thumb.classList.toggle("is-active", active);
      thumb.setAttribute("aria-current", active ? "true" : "false");
    });

    $$(".index-card").forEach((card, i) => {
      card.classList.toggle("current", i === current);
      card.setAttribute("aria-current", i === current ? "true" : "false");
    });

    hotspots.classList.toggle("is-visible", current === 7);

    currentNo.textContent = pad(current + 1);
    currentTitle.textContent = SLIDES[current].title;
    stripCurrent.textContent = pad(current + 1);
    progressFill.style.width = `${((current + 1) / TOTAL) * 100}%`;

    const activeThumb = thumbsEl.children[current];
    if (activeThumb) {
      const left = activeThumb.offsetLeft - (thumbsEl.clientWidth - activeThumb.clientWidth) / 2;
      thumbsEl.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    }

    if (currentView() === "player") writeRoute("player");
  }

  function go(index) {
    if (!deckReady) return;
    const next = Math.max(0, Math.min(TOTAL - 1, index));
    current = next;
    if (currentView() !== "player") setView("player");
    paint();
  }

  function step(delta) { go(current + delta); }

  /* ---------------- index overlay ---------------- */
  function openIndex() {
    focusBeforeIndex = document.activeElement;
    indexOverlay.hidden = false;
    document.body.classList.add("has-overlay");
    $("#indexClose").focus({ preventScroll: true });
  }

  function closeIndex() {
    if (indexOverlay.hidden) return;
    indexOverlay.hidden = true;
    document.body.classList.remove("has-overlay");
    if (focusBeforeIndex && typeof focusBeforeIndex.focus === "function") focusBeforeIndex.focus({ preventScroll: true });
  }

  /* ---------------- video modal ---------------- */
  function openVideo(id) {
    const data = VIDEOS[id];
    if (!data) return;
    focusBeforeVideo = document.activeElement;
    videoEyebrow.textContent = data.eyebrow;
    videoTitle.textContent = data.title;
    videoSub.textContent = data.sub;
    videoMeta.textContent = data.meta;
    videoPlayer.poster = data.poster;
    videoPlayer.src = data.source || data.src;
    videoPlayer.currentTime = 0;
    videoPlayer.load();
    videoSourceLink.href = data.source || data.src;
    videoOverlay.hidden = false;
    document.body.classList.add("has-overlay");
    $("#videoClose").focus({ preventScroll: true });
    const attempt = videoPlayer.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
  }

  function closeVideo() {
    if (videoOverlay.hidden) return;
    videoPlayer.pause();
    videoPlayer.removeAttribute("src");
    videoPlayer.load();
    videoOverlay.hidden = true;
    document.body.classList.remove("has-overlay");
    if (focusBeforeVideo && typeof focusBeforeVideo.focus === "function") focusBeforeVideo.focus({ preventScroll: true });
  }

  /* ---------------- original work gallery ---------------- */
  function openImage(data) {
    focusBeforeImage = document.activeElement;
    imageGallery = data.images && data.images.length
      ? data.images.slice()
      : [{ src: data.src, original: data.original || data.src }];
    imageGalleryIndex = 0;
    imageBaseMeta = data.meta || "";
    imageEyebrow.textContent = data.eyebrow || "ORIGINAL WORKS / ARCHIVE";
    imageTitle.textContent = data.title || "";
    imageSub.textContent = data.sub || "";
    imageOverlay.hidden = false;
    document.body.classList.add("has-overlay");
    renderImageGallery();
    $("#imageClose").focus({ preventScroll: true });
  }

  function renderImageGallery() {
    const item = imageGallery[imageGalleryIndex];
    if (!item) return;
    // Show the small thumb immediately, then swap in the full image once it arrives.
    imageViewer.src = item.thumb || item.src;
    const imageToken = imageGalleryIndex;
    const fullImage = new Image();
    fullImage.onload = () => {
      if (imageToken === imageGalleryIndex) imageViewer.src = item.src;
    };
    fullImage.src = item.src;
    imageViewer.alt = item.title || imageTitle.textContent || "作品原图";
    imageOriginal.href = item.original || item.src;
    const dims = item.w && item.h ? ` · ${item.w} × ${item.h}` : "";
    const count = imageGallery.length > 1
      ? ` · ORIGINAL ${pad(imageGalleryIndex + 1)} / ${pad(imageGallery.length)}`
      : "";
    imageMeta.textContent = `${imageBaseMeta}${count}${dims}`.trim();

    imageThumbs.innerHTML = imageGallery.length > 1
      ? imageGallery.map((it, i) => `
          <button class="image-thumb ${i === imageGalleryIndex ? "is-active" : ""}" type="button" data-gallery="${i}" aria-label="作品原图 ${i + 1}">
            <img src="${it.thumb || it.src}" alt="" draggable="false" decoding="async">
          </button>`).join("")
      : "";

    $$(".image-thumb").forEach((button) => {
      button.addEventListener("click", () => {
        imageGalleryIndex = Number(button.dataset.gallery);
        renderImageGallery();
      });
    });
  }

  function closeImage() {
    if (imageOverlay.hidden) return;
    imageOverlay.hidden = true;
    imageThumbs.innerHTML = "";
    document.body.classList.remove("has-overlay");
    if (focusBeforeImage && typeof focusBeforeImage.focus === "function") focusBeforeImage.focus({ preventScroll: true });
  }

  /* ---------------- resume viewer ---------------- */
  function setResume(tab) {
    const src = RESUMES[tab];
    if (!src) return;
    resumeTabs.forEach((button) => {
      const active = button.dataset.resume === tab;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });
    resumeImage.src = src.preview;
    resumeImage.alt = `童欣简历 — ${buttonLabel(tab)}`;
    resumeOpen.href = src.pdf;
    window.setTimeout(() => warmOtherResumes(tab), 350);
  }

  function buttonLabel(tab) {
    const labels = { character: "角色建模", lighting: "灯光渲染", interactive: "实时交互", art: "美术" };
    return labels[tab] || "简历";
  }

  function openResume(tab = "character") {
    focusBeforeResume = document.activeElement;
    resumeOverlay.hidden = false;
    document.body.classList.add("has-overlay");
    setResume(tab);
    $("#resumeClose").focus({ preventScroll: true });
  }

  function closeResume() {
    if (resumeOverlay.hidden) return;
    resumeOverlay.hidden = true;
    document.body.classList.remove("has-overlay");
    if (focusBeforeResume && typeof focusBeforeResume.focus === "function") focusBeforeResume.focus({ preventScroll: true });
  }

  /* ---------------- fullscreen ---------------- */
  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch (err) {
      // Some embedded browsers disallow fullscreen; no-op.
    }
  }

  function openSlideImage() {
    const originals = window.PAGE_ORIGINALS && window.PAGE_ORIGINALS[current + 1];
    openImage({
      images: originals && originals.length ? originals : [{ src: slideSrc(current) }],
      title: SLIDES[current].title,
      eyebrow: "ARCHIVE PLAYER / ORIGINAL WORKS",
      sub: SLIDES[current].sub,
      meta: `SHEET ${pad(current + 1)} / ${TOTAL}`,
      alt: `原图 — ${SLIDES[current].title}`
    });
  }

  /* ---------------- events ---------------- */
  $("#brandBtn").addEventListener("click", goHome);
  $("#homeBtn").addEventListener("click", goHome);
  $("#prevBtn").addEventListener("click", () => step(-1));
  $("#nextBtn").addEventListener("click", () => step(1));
  $("#stripPrev").addEventListener("click", () => step(-1));
  $("#stripNext").addEventListener("click", () => step(1));
  $("#indexBtn").addEventListener("click", openIndex);
  $("#indexClose").addEventListener("click", closeIndex);
  $("#indexReelBtn").addEventListener("click", () => openVideo("reel"));
  $("#fsBtn").addEventListener("click", toggleFullscreen);
  $("#videoClose").addEventListener("click", closeVideo);
  $("#imageClose").addEventListener("click", closeImage);
  $("#homeResumeBtn").addEventListener("click", () => openResume("character"));
  $("#resumeBtn").addEventListener("click", () => openResume("character"));
  $("#resumeClose").addEventListener("click", closeResume);
  resumeImage.addEventListener("click", () => window.open(resumeOpen.href, "_blank", "noopener"));
  introSkip.addEventListener("click", skipIntro);

  enterBtn.addEventListener("click", () => enterPlayer(FIELDS[currentField].page));

  const artifact = $("#artifact");
  artifact.addEventListener("click", openFieldImage);
  artifact.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openFieldImage();
    }
  });

  $$(".field-btn").forEach((button) => {
    button.addEventListener("click", () => setField(button.dataset.mode));
  });

  $$("[data-enter]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      enterPlayer(Number(link.dataset.enter));
    });
  });

  indexOverlay.addEventListener("click", (event) => {
    if (event.target === indexOverlay) closeIndex();
  });
  videoOverlay.addEventListener("click", (event) => {
    if (event.target === videoOverlay) closeVideo();
  });
  imageOverlay.addEventListener("click", (event) => {
    if (event.target === imageOverlay) closeImage();
  });
  resumeOverlay.addEventListener("click", (event) => {
    if (event.target === resumeOverlay) closeResume();
  });
  resumeTabs.forEach((button) => {
    button.addEventListener("click", () => setResume(button.dataset.resume));
  });

  stage.addEventListener("click", (event) => {
    if (currentView() !== "player" || !videoOverlay.hidden || !indexOverlay.hidden || !imageOverlay.hidden) return;
    if (event.target.closest(".hotspot")) return;
    if (suppressStageClick) {
      suppressStageClick = false;
      return;
    }
    openSlideImage();
  });

  $$("[data-video]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      openVideo(button.dataset.video);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (!intro.hidden) {
      if (event.key === "Escape" || event.key === "Enter") {
        event.preventDefault();
        skipIntro();
      }
      return;
    }
    if (!resumeOverlay.hidden) {
      if (event.key === "Escape") closeResume();
      return;
    }
    if (!imageOverlay.hidden) {
      if (event.key === "Escape") closeImage();
      return;
    }
    if (!videoOverlay.hidden) {
      if (event.key === "Escape") closeVideo();
      return;
    }
    if (!indexOverlay.hidden) {
      if (event.key === "Escape") closeIndex();
      return;
    }

    if (currentView() === "home") {
      if (event.target.closest("button, a, input, textarea")) return;
      if (event.key === "1") setField("sculpt");
      else if (event.key === "2") setField("illustration");
      else if (event.key === "3") setField("visual");
      else if (event.key === "4") setField("graphic");
      else if (event.key === "5") setField("motion");
      else if (event.key === "Enter") enterPlayer(FIELDS[currentField].page);
      else if (event.key.toLowerCase() === "r") openVideo("reel");
      else if (event.key.toLowerCase() === "f") toggleFullscreen();
      return;
    }

    if (event.key === "ArrowRight" || event.key === "PageDown" || (event.key === " " && !event.shiftKey)) {
      if (event.key === " " && event.target.closest("button, a")) return;
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft" || event.key === "PageUp" || (event.key === " " && event.shiftKey)) {
      if (event.key === " " && event.target.closest("button, a")) return;
      event.preventDefault();
      step(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      go(0);
    } else if (event.key === "End") {
      event.preventDefault();
      go(TOTAL - 1);
    } else if (event.key.toLowerCase() === "g") {
      openIndex();
    } else if (event.key.toLowerCase() === "f") {
      toggleFullscreen();
    } else if (event.key.toLowerCase() === "r") {
      openVideo("reel");
    } else if (event.key.toLowerCase() === "h") {
      goHome();
    } else if (event.key === "Escape") {
      closeIndex();
    }
  });

  stageWrap.addEventListener("wheel", (event) => {
    if (currentView() !== "player" || !videoOverlay.hidden || !indexOverlay.hidden) return;
    event.preventDefault();
    if (wheelLocked) return;
    if (Math.abs(event.deltaY) < 18 && Math.abs(event.deltaX) < 18) return;
    wheelLocked = true;
    step(event.deltaY > 0 || event.deltaX > 0 ? 1 : -1);
    window.setTimeout(() => { wheelLocked = false; }, 760);
  }, { passive: false });

  stageWrap.addEventListener("touchstart", (event) => {
    if (currentView() !== "player" || !videoOverlay.hidden || !indexOverlay.hidden) return;
    if (event.target.closest(".hotspot, button")) return;
    const touch = event.touches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
  }, { passive: true });

  stageWrap.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStartX;
    const dy = touch.clientY - touchStartY;
    touchStartX = null;
    touchStartY = null;
    if (Math.abs(dx) < 54 || Math.abs(dx) < Math.abs(dy)) return;
    suppressStageClick = true;
    window.setTimeout(() => { suppressStageClick = false; }, 450);
    step(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------------- home pointer atmosphere ---------------- */
  const cursorMoonImages = $$(".moon-eye__moon-img");
  let cursorReady = false;
  if (cursorMoonImages.length) {
    Promise.all(cursorMoonImages.map((img) => (img.decode ? img.decode().catch(() => {}) : Promise.resolve())))
      .then(() => { cursorReady = cursorMoonImages.some((img) => img.naturalWidth > 0); });
  }

  // Keep the native cursor until the custom eye is decoded; never leave the pointer invisible.
  new MutationObserver(() => {
    if (!document.body.classList.contains("has-overlay")) return;
    if (document.body.classList.contains("cursor-on")) document.body.classList.remove("cursor-on");
    if (moonEye.classList.contains("is-on")) moonEye.classList.remove("is-on", "is-hovering");
  }).observe(document.body, { attributes: true, attributeFilter: ["class"] });

  home.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const nx = (event.clientX / window.innerWidth) * 2 - 1;
    const ny = (event.clientY / window.innerHeight) * 2 - 1;
    home.style.setProperty("--mx", nx.toFixed(3));
    home.style.setProperty("--my", ny.toFixed(3));
    home.style.setProperty("--gx", `${Math.round((event.clientX / window.innerWidth) * 100)}%`);
    home.style.setProperty("--gy", `${Math.round((event.clientY / window.innerHeight) * 100)}%`);

    if (cursorReady) {
      document.body.classList.add("cursor-on");
      moonEye.classList.add("is-on");
      moonEye.style.left = `${event.clientX}px`;
      moonEye.style.top = `${event.clientY}px`;
      const interactive = event.target.closest("button, a, .artifact");
      moonEye.classList.toggle("is-hovering", Boolean(interactive));
    } else {
      moonEye.classList.remove("is-on", "is-hovering");
      document.body.classList.remove("cursor-on");
    }

    const x = Math.round((event.clientX / window.innerWidth) * 9999);
    const y = Math.round((event.clientY / window.innerHeight) * 9999);
    cursorCoords.textContent = `X ${String(x).padStart(4, "0")} / Y ${String(y).padStart(4, "0")}`;
  });

  home.addEventListener("pointerleave", () => {
    moonEye.classList.remove("is-on", "is-hovering");
    document.body.classList.remove("cursor-on");
  });

  home.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch" || event.button !== 0) return;
    blinkEye();
    nextPhase();
  });

  /* moon-eye cursor: 7 phases, blink and left/right look */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PHASE_COUNT = 7;
  let phaseIndex = 3;

  function setPhase(index) {
    const next = (index + PHASE_COUNT) % PHASE_COUNT;
    const imgs = $$(".moon-eye__moon-img");
    const target = imgs.find((img) => Number(img.dataset.phase) === next);
    // Never switch to a phase that has not finished loading; keep the current moon instead of showing black.
    if (!target || !target.complete || !target.naturalWidth) return;
    phaseIndex = next;
    imgs.forEach((img) => {
      img.classList.toggle("is-active", Number(img.dataset.phase) === phaseIndex);
    });
  }

  function nextPhase() { setPhase(phaseIndex + 1); }

  function blinkEye() {
    if (reduceMotion) return;
    moonEye.classList.remove("is-blinking");
    void moonEye.offsetWidth;
    moonEye.classList.add("is-blinking");
    window.setTimeout(() => moonEye.classList.remove("is-blinking"), 170);
  }

  if (!reduceMotion) {
    window.setInterval(() => {
      if (Math.random() < 0.78) {
        blinkEye();
        if (Math.random() < 0.18) window.setTimeout(blinkEye, 280);
      }
    }, 4300);

    let lookLeft = false;
    window.setInterval(() => {
      lookLeft = !lookLeft;
      moonEye.style.setProperty("--look-x", lookLeft ? "-2.4px" : "2.4px");
    }, 2500);
  }

  window.addEventListener("hashchange", () => {
    const route = readRoute();
    if (route.view === "player") {
      if (currentView() !== "player" || current !== route.index) {
        current = route.index;
        setView("player");
        paint();
      }
    } else if (currentView() !== "home") {
      goHome();
    }
  });
})();
