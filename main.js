import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { animate, stagger } from 'motion';
import { PROJECTS, getLocalizedProject } from './projects.js';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_RAW,
  CONTACT_PHONE_DISPLAY,
  CONTACT_LINE_ID,
  STORAGE_LANG_KEY,
  getDict,
  resolveInitialLang
} from './i18n.js';

gsap.registerPlugin(ScrollTrigger, Flip);

const PROJECTS_BY_ID = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
let currentLang = resolveInitialLang();
let activeFilter = 'all';
let galleryBatchTriggers = [];
let activeDialogAnimation = null;

let modalApi = null;
let navApi = null;
let copyButtonsApi = null;
let cmdkApi = null;

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
const desktopDockQuery = window.matchMedia('(min-width: 641px)');
const mobileNavQuery = window.matchMedia('(max-width: 860px)');
const isApplePlatform = /(Mac|iPhone|iPod|iPad)/i.test(
  (navigator.userAgentData && navigator.userAgentData.platform) ||
    navigator.platform ||
    navigator.userAgent ||
    ''
);

const IMAGE_DIMENSIONS = {
  './images/projects/cru-chatbot-console.webp': [1265, 596],
  './images/projects/cru-chatbot-kb.webp': [1265, 599],
  './images/projects/cru-chatbot-overview.webp': [1280, 800],
  './images/projects/doc-studio-60sn.webp': [1280, 800],
  './images/projects/doc-studio-dark.webp': [1280, 800],
  './images/projects/doc-studio-export.webp': [1280, 800],
  './images/projects/edpex-live.webp': [1280, 800],
  './images/projects/foresee.webp': [1440, 742],
  './images/projects/tts-wordpress-catalog.webp': [1280, 800],
  './images/projects/tts-wordpress.webp': [1280, 800],
  './images/projects/zeroexter-desing.webp': [1440, 900],
  './images/ttshub_captures/01_dashboard.webp': [1440, 810],
  './images/ttshub_captures/02_cctv_gis_map.webp': [1440, 810],
  './images/ttshub_captures/03_admin_console.webp': [1440, 810],
  './images/ttshub_captures/04_stock_inventory.webp': [1440, 810],
  './images/ttshub_captures/05_ot_and_payslip.webp': [1440, 810],
  './images/ttshub_captures/06_repair_jobs.webp': [1440, 810],
  './images/ttshub_captures/07_contracts_summary.webp': [1440, 810],
  './images/ttshub_captures/08_quotation_system.webp': [1440, 810],
  './images/ttshub_captures/09_job_requisition.webp': [1440, 810],
  './images/ttshub_captures/10_borrow_equipment.webp': [1440, 810],
  './images/ttshub_captures/11_task_management.webp': [1440, 810],
  './images/ttshub_captures/12_system_manual.webp': [1440, 810]
};

function getImageDimensions(src) {
  return IMAGE_DIMENSIONS[src] || [1280, 800];
}

function prefersReducedMotion() {
  return reducedMotionQuery.matches;
}

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function lookupPath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc != null ? acc[part] : undefined), obj);
}

// ==========================================================================
// 0. Live Screen-Reader Announcer & Top-Center Micro-Toast (Top-Layer Safe)
// ==========================================================================
function announce(message) {
  const el = document.getElementById('liveAnnouncer');
  if (!el || !message) return;
  el.textContent = '';
  window.requestAnimationFrame(() => {
    el.textContent = message;
  });
}

let toastHideTimer = null;
let toastPopoverTimer = null;

function showToast(message) {
  const toast = document.getElementById('toastBar');
  if (!toast || !message) return;

  if (toastHideTimer) clearTimeout(toastHideTimer);
  if (toastPopoverTimer) clearTimeout(toastPopoverTimer);

  toast.innerHTML = `
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
    <span>${escapeHTML(message)}</span>
  `;

  // Promote to Top Layer above any open <dialog> via Popover API when supported
  if (typeof toast.showPopover === 'function') {
    try {
      if (toast.matches(':popover-open')) toast.hidePopover();
      toast.showPopover();
    } catch (_) {}
  }

  toast.classList.add('is-visible');
  announce(message);

  toastHideTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
    const delay = prefersReducedMotion() ? 0 : 220;
    toastPopoverTimer = setTimeout(() => {
      if (typeof toast.hidePopover === 'function') {
        try {
          if (toast.matches(':popover-open')) toast.hidePopover();
        } catch (_) {}
      }
      toastPopoverTimer = null;
    }, delay);
    toastHideTimer = null;
  }, 2400);
}

// ==========================================================================
// 1. Bilingual Engine (Zero-CLS Pre-Paint EN + Live TH/EN Toggle)
// ==========================================================================
function syncLangToggleVisual() {
  const toggleBtn = document.getElementById('langToggle');
  if (!toggleBtn) return;
  const dict = getDict(currentLang);
  toggleBtn.setAttribute('aria-label', dict.a11y.langToggleAria);
  toggleBtn.setAttribute('title', dict.a11y.langToggleTitle);
  toggleBtn.dataset.lang = currentLang;
  toggleBtn.querySelectorAll('[data-lang-opt]').forEach(opt => {
    opt.classList.toggle('is-active', opt.dataset.langOpt === currentLang);
  });
}

function updateDockLocale() {
  const dict = getDict(currentLang);
  const dockWrap = document.getElementById('framerDock');
  if (dockWrap) dockWrap.setAttribute('aria-label', dict.a11y.dockAria);

  const dockMap = [
    ['[data-dock-section="hero"]', dict.dock.hero.tooltip, dict.dock.hero.aria],
    ['[data-dock-section="flagship"]', dict.dock.flagship.tooltip, dict.dock.flagship.aria],
    ['#dockIndexLink', dict.dock.index.tooltip(PROJECTS.length), dict.dock.index.aria],
    ['[data-dock-section="capabilities"]', dict.dock.capabilities.tooltip, dict.dock.capabilities.aria],
    ['[data-dock-section="contact"]', dict.dock.contact.tooltip, dict.dock.contact.aria],
    ['#dockScrollTop', dict.dock.top.tooltip, dict.dock.top.aria]
  ];

  dockMap.forEach(([selector, tooltip, aria]) => {
    const el = document.querySelector(selector);
    if (!el) return;
    el.setAttribute('data-tooltip', tooltip);
    el.setAttribute('aria-label', aria);
  });
}

function applyLanguage(lang, { userTriggered = false, skipGallery = false, syncUrl = true } = {}) {
  currentLang = lang === 'en' ? 'en' : 'th';
  const dict = getDict(currentLang);

  document.documentElement.lang = currentLang;
  document.title = dict.meta.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.meta.description);

  // Plain-text nodes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = lookupPath(dict, el.dataset.i18n);
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  // Rich HTML nodes (strong, accent spans, project count spans)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const val = lookupPath(dict, el.dataset.i18nHtml);
    if (typeof val === 'string') {
      el.innerHTML = val;
    }
  });

  // Workbench pills
  document.querySelectorAll('[data-wb-pills]').forEach(container => {
    const panelKey = container.dataset.wbPills;
    const panelData = dict.workbench.panels[panelKey];
    if (panelData && Array.isArray(panelData.pills)) {
      container.innerHTML = panelData.pills.map(p => `<span class="pill">${escapeHTML(p)}</span>`).join('');
    }
  });

  // Flagship 3-Metric Proof Strips & Card aria-labels
  document.querySelectorAll('.flagship-item[data-project-id]').forEach(card => {
    const id = card.dataset.projectId;
    const cardDict = dict.flagship.cards[id];
    if (!cardDict) return;
    card.setAttribute('aria-label', cardDict.aria);
    const metricsEl = card.querySelector('[data-flagship-metrics]');
    if (metricsEl && Array.isArray(cardDict.metrics)) {
      metricsEl.innerHTML = cardDict.metrics
        .map(
          m => `
          <div class="metric-cell">
            <span class="metric-value">${escapeHTML(m.value)}</span>
            <span class="metric-label">${escapeHTML(m.label)}</span>
          </div>
        `
        )
        .join('');
    }
  });

  // Shared ARIA labels across landmarks & interactive controls
  const ariaTargets = [
    ['#brandLink', 'aria-label', dict.a11y.brandAria],
    ['#navLinks', 'aria-label', dict.a11y.primaryNavAria],
    ['#cmdkTrigger', 'aria-label', dict.a11y.cmdkTriggerAria],
    ['#cmdkTrigger', 'title', `${dict.a11y.cmdkTriggerTitle} (${isApplePlatform ? '⌘K' : 'Ctrl+K'})`],
    ['#heroWorkbench', 'aria-label', dict.a11y.workbenchAria],
    ['#wbTablist', 'aria-label', dict.a11y.workbenchTabsAria],
    ['#filterTabs', 'aria-label', dict.a11y.filterGroupAria],
    ['#dialogShareBtn', 'aria-label', dict.a11y.shareBtnAria],
    ['#dialogPrevBtn', 'aria-label', dict.a11y.prevSlideAria],
    ['#dialogNextBtn', 'aria-label', dict.a11y.nextSlideAria],
    ['#dialogThumbs', 'aria-label', dict.a11y.thumbsRegionAria],
    ['#dialogZoomBtn', 'aria-label', dict.a11y.zoomBtnAria],
    ['#dialogLightbox', 'aria-label', dict.a11y.lightboxRegionAria],
    ['#lightboxCloseBtn', 'aria-label', dict.a11y.lightboxCloseAria],
    ['#lightboxPrevBtn', 'aria-label', dict.a11y.prevSlideAria],
    ['#lightboxNextBtn', 'aria-label', dict.a11y.nextSlideAria],
    ['#cmdkDialog', 'aria-label', dict.cmdk.dialogAria],
    ['#cmdkInput', 'aria-label', dict.cmdk.inputAria],
    ['#cmdkInput', 'placeholder', dict.cmdk.placeholder],
    ['#cmdkList', 'aria-label', dict.cmdk.listAria],
    ['#cmdkCloseBtn', 'aria-label', dict.cmdk.closeBtn]
  ];

  ariaTargets.forEach(([selector, attr, val]) => {
    const el = document.querySelector(selector);
    if (el && typeof val === 'string') el.setAttribute(attr, val);
  });

  syncLangToggleVisual();
  syncProjectCounts();
  updateDockLocale();

  if (navApi) navApi.refreshMenuAria();
  if (copyButtonsApi) copyButtonsApi.refreshLabels();

  if (!skipGallery) {
    renderProjectGallery({ preserveState: true });
  }

  if (modalApi) modalApi.rerenderIfOpen();
  if (cmdkApi) cmdkApi.refreshLanguage();

  if (userTriggered) {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    } catch (_) {}

    if (syncUrl) {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        if (currentLang === 'en') {
          url.searchParams.set('lang', 'en');
        } else {
          url.searchParams.delete('lang');
        }
        window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
      }
    }

    ScrollTrigger.refresh();
    announce(dict.a11y.langSwitched);
  }
}

function initLangToggle() {
  const btn = document.getElementById('langToggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const nextLang = currentLang === 'th' ? 'en' : 'th';
    applyLanguage(nextLang, { userTriggered: true });
  });
}

// ==========================================================================
// 2. Dynamic Project Counts & Gallery Rendering (All 8 Projects)
// ==========================================================================
function syncProjectCounts() {
  const counts = {
    all: PROJECTS.length,
    web: PROJECTS.filter(p => p.category === 'web').length,
    automation: PROJECTS.filter(p => p.category === 'automation').length,
    motion: PROJECTS.filter(p => p.category === 'motion').length
  };

  document.querySelectorAll('[data-project-count]').forEach(el => {
    const key = el.dataset.projectCount;
    if (key in counts) {
      el.textContent = String(counts[key]);
    }
  });

  const dockIndexLink = document.getElementById('dockIndexLink');
  if (dockIndexLink) {
    const dict = getDict(currentLang);
    dockIndexLink.setAttribute('data-tooltip', dict.dock.index.tooltip(counts.all));
  }
}

function attachCardInteractiveEffects(cards) {
  cards.forEach(card => {
    if (card.dataset.effectsBound === '1') return;
    card.dataset.effectsBound = '1';

    card.addEventListener('mousemove', e => {
      if (!finePointerQuery.matches) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });

    if (finePointerQuery.matches && !prefersReducedMotion()) {
      const xTo = gsap.quickTo(card, 'rotationY', { duration: 0.38, ease: 'power2.out' });
      const yTo = gsap.quickTo(card, 'rotationX', { duration: 0.38, ease: 'power2.out' });

      card.addEventListener('mousemove', e => {
        if (prefersReducedMotion() || !finePointerQuery.matches) return;
        const rect = card.getBoundingClientRect();
        const normX = (e.clientX - rect.left) / rect.width - 0.5;
        const normY = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.set(card, { transformPerspective: 1000 });
        xTo(normX * 3.5);
        yTo(-normY * 3.5);
      });

      card.addEventListener('mouseleave', () => {
        xTo(0);
        yTo(0);
      });
    }
  });
}

function renderProjectGallery({ preserveState = false } = {}) {
  const container = document.getElementById('galleryGrid');
  if (!container) return;

  const dict = getDict(currentLang);

  container.innerHTML = PROJECTS.map(raw => {
    const p = getLocalizedProject(raw, currentLang);
    const [imgW, imgH] = getImageDimensions(p.image);
    let statusBadge = '';
    if (p.videos && p.videos.length > 0) {
      statusBadge = `<span class="gallery-live-badge is-video">${escapeHTML(dict.archive.videosBadge(p.videos.length))}</span>`;
    } else if (p.liveUrl) {
      statusBadge = `<span class="gallery-live-badge is-live"><span class="live-dot" aria-hidden="true"></span>${escapeHTML(p.liveLabel || 'Live')}</span>`;
    } else if (p.statusBadge) {
      const badgeTone = p.id === 'cru-ai-chatbot' ? ' is-research' : ' is-client';
      statusBadge = `<span class="gallery-live-badge${badgeTone}">${escapeHTML(p.statusBadge)}</span>`;
    }

    const hiddenByFilter = preserveState && activeFilter !== 'all' && p.category !== activeFilter;
    const revealedAttr = preserveState ? ' data-revealed="1"' : '';
    const styleAttr = hiddenByFilter ? ' style="display: none; opacity: 1;"' : preserveState ? ' style="display: flex; opacity: 1;"' : '';

    return `
      <article class="gallery-card" data-category="${escapeHTML(p.category)}" data-project-id="${escapeHTML(p.id)}"${revealedAttr}${styleAttr} tabindex="0" role="button" aria-label="${escapeHTML(dict.archive.cardAriaPrefix)} ${escapeHTML(p.title)}">
        <div class="gallery-thumb">
          ${statusBadge}
          <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)}" width="${imgW}" height="${imgH}" loading="lazy" decoding="async" />
          <span class="gallery-year-badge">${escapeHTML(p.year)}</span>
        </div>
        <div class="gallery-body">
          <span class="gallery-cat">${escapeHTML(p.categoryName)}</span>
          <h3 class="gallery-title">${escapeHTML(p.title)}</h3>
          <p class="gallery-sub">${escapeHTML(p.subtitle)}</p>
          <p class="gallery-desc">${escapeHTML(p.summary)}</p>
          <div class="gallery-footer">
            <div class="tag-group">
              ${p.tags.slice(0, 2).map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('')}
            </div>
            <span class="open-detail-label">${escapeHTML(dict.archive.cardOpenLabel)} <span class="ext-arrow" aria-hidden="true">↗</span></span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  if (preserveState) {
    if (galleryBatchTriggers.length) {
      galleryBatchTriggers.forEach(t => t.kill());
      galleryBatchTriggers = [];
    }
    attachCardInteractiveEffects(Array.from(container.querySelectorAll('.gallery-card')));
  }
}

// ==========================================================================
// 3. GSAP Choreographed Animations (Full Reduced-Motion Compliance)
// ==========================================================================
function initGSAPAnimations() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 3.1 Hero Entrance Timeline
    const heroTl = gsap.timeline({
      defaults: { ease: 'power3.out', duration: 0.7 }
    });

    heroTl
      .from('#heroHeadline', { y: 26, opacity: 0 })
      .from('#heroDesc', { y: 18, opacity: 0 }, '-=0.45')
      .from('#heroCta .btn', { y: 14, opacity: 0, stagger: 0.09 }, '-=0.4')
      .from('.fact-box', { y: 14, opacity: 0, stagger: 0.08 }, '-=0.4')
      .from('#heroWorkbench', { x: 24, opacity: 0, duration: 0.75 }, '-=0.55');

    // 3.2 Animated Number Counters (Supports integers and fixed decimals like 3.38)
    document.querySelectorAll('.count-num').forEach(el => {
      const target = parseFloat(el.dataset.target || el.textContent || '0');
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const counter = { val: 0 };
      gsap.to(counter, {
        val: target,
        duration: 1.4,
        ease: 'power2.out',
        delay: 0.2,
        onUpdate: () => {
          el.textContent = decimals > 0
            ? counter.val.toFixed(decimals)
            : Math.round(counter.val).toLocaleString();
        }
      });
    });

    // 3.3 Section Headers Scroll Reveal
    gsap.utils.toArray('.section-header').forEach(header => {
      gsap.from(header.children, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: header,
          start: 'top 86%',
          toggleActions: 'play none none none'
        }
      });
    });

    // 3.4 Flagship Case Studies Scroll Reveal & Collision-Free Scrub Parallax
    gsap.utils.toArray('.flagship-item').forEach(card => {
      gsap.from(card, {
        y: 36,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 86%',
          toggleActions: 'play none none none'
        }
      });

      const img = card.querySelector('.media-frame img');
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.05, yPercent: -2.2 },
          {
            scale: 1,
            yPercent: 2.2,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      }
    });

    // 3.5 Gallery Cards Staggered Batch Reveal (Guarded against double-fade after filter/lang)
    galleryBatchTriggers = ScrollTrigger.batch('.gallery-card', {
      start: 'top 90%',
      onEnter: batch => {
        const unrevealed = batch.filter(el => el.dataset.revealed !== '1');
        if (!unrevealed.length) return;
        unrevealed.forEach(el => {
          el.dataset.revealed = '1';
        });
        gsap.fromTo(
          unrevealed,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.07, ease: 'power3.out', overwrite: true }
        );
      },
      once: true
    });

    // 3.6 Capabilities & Milestones Reveal
    gsap.from('.cap-card', {
      y: 28,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.cap-grid',
        start: 'top 86%',
        toggleActions: 'play none none none'
      }
    });

    gsap.from('.milestone-entry', {
      x: 20,
      opacity: 0,
      duration: 0.55,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.milestone-box',
        start: 'top 86%',
        toggleActions: 'play none none none'
      }
    });
  });
}

// ==========================================================================
// 4. Hero Workbench Switcher (Stacked ARIA Panels + IntersectionObserver Pause)
// ==========================================================================
function initWorkbench() {
  const tablist = document.querySelector('#heroWorkbench [role="tablist"]');
  const tabs = Array.from(document.querySelectorAll('.wb-tab'));
  const panels = Array.from(document.querySelectorAll('#wbStage .wb-panel'));
  const stage = document.getElementById('wbStage');
  const card = document.getElementById('heroWorkbench');

  if (!tabs.length || !panels.length || !stage) return;

  let currentIdx = 0;
  let autoTimer = null;
  let resumeTimeout = null;
  let isUserInteracting = false;
  let isInViewport = true;
  const AUTO_INTERVAL = 8000;
  const RESUME_DELAY = 15000;

  function activateTab(index, { animateTransition = true, moveFocus = false } = {}) {
    currentIdx = index;
    const tab = tabs[index];
    const key = tab.dataset.tab;

    tabs.forEach((t, i) => {
      const active = i === index;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
      t.setAttribute('tabindex', active ? '0' : '-1');
    });

    let activePanel = null;
    panels.forEach(panel => {
      const isMatch = panel.dataset.panel === key;
      panel.classList.toggle('is-active', isMatch);
      panel.style.opacity = '';
      panel.style.transform = '';
      if (isMatch) {
        panel.removeAttribute('aria-hidden');
        panel.inert = false;
        panel.setAttribute('tabindex', '0');
        activePanel = panel;
      } else {
        panel.setAttribute('aria-hidden', 'true');
        panel.inert = true;
        panel.removeAttribute('tabindex');
      }
    });

    if (moveFocus) tab.focus();

    if (activePanel && animateTransition && !prefersReducedMotion()) {
      animate(activePanel, { opacity: [0.45, 1], y: [5, 0] }, { type: 'spring', stiffness: 400, damping: 26 });
      const pillsEl = activePanel.querySelector('.wb-pills');
      if (pillsEl && pillsEl.children.length > 0) {
        animate(
          pillsEl.children,
          { scale: [0.85, 1], opacity: [0, 1] },
          { delay: stagger(0.035), type: 'spring', stiffness: 440, damping: 20 }
        );
      }
    }
  }

  function stopAutoCycle() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function clearResumeTimeout() {
    if (resumeTimeout) {
      clearTimeout(resumeTimeout);
      resumeTimeout = null;
    }
  }

  function startAutoCycle() {
    stopAutoCycle();
    if (prefersReducedMotion() || !isInViewport || document.hidden) return;
    autoTimer = setInterval(() => {
      if (!isUserInteracting && isInViewport && !document.hidden && !prefersReducedMotion()) {
        activateTab((currentIdx + 1) % tabs.length, { animateTransition: true });
      }
    }, AUTO_INTERVAL);
  }

  function handleUserSelect(idx, { moveFocus = false } = {}) {
    isUserInteracting = true;
    activateTab(idx, { animateTransition: true, moveFocus });
    stopAutoCycle();
    clearResumeTimeout();
    if (!prefersReducedMotion()) {
      resumeTimeout = setTimeout(() => {
        resumeTimeout = null;
        isUserInteracting = false;
        if (isInViewport && !document.hidden) {
          startAutoCycle();
        }
      }, RESUME_DELAY);
    }
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => handleUserSelect(idx));
  });

  if (tablist) {
    tablist.addEventListener('keydown', e => {
      let nextIdx = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextIdx = (currentIdx + 1) % tabs.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
      } else if (e.key === 'Home') {
        nextIdx = 0;
      } else if (e.key === 'End') {
        nextIdx = tabs.length - 1;
      }

      if (nextIdx !== null) {
        e.preventDefault();
        handleUserSelect(nextIdx, { moveFocus: true });
      }
    });
  }

  if (card) {
    card.addEventListener('mouseenter', () => {
      isUserInteracting = true;
    });
    card.addEventListener('mouseleave', () => {
      isUserInteracting = false;
    });
    card.addEventListener('focusin', () => {
      isUserInteracting = true;
    });
    card.addEventListener('focusout', e => {
      if (!card.contains(e.relatedTarget)) {
        isUserInteracting = false;
      }
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        entries => {
          const entry = entries[0];
          if (!entry) return;
          isInViewport = entry.isIntersecting;
          if (isInViewport) {
            if (!isUserInteracting && !resumeTimeout) {
              startAutoCycle();
            }
          } else {
            stopAutoCycle();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(card);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoCycle();
    } else if (isInViewport && !isUserInteracting && !resumeTimeout) {
      startAutoCycle();
    }
  });

  reducedMotionQuery.addEventListener('change', e => {
    if (e.matches) {
      stopAutoCycle();
      clearResumeTimeout();
    } else if (isInViewport && !document.hidden) {
      startAutoCycle();
    }
  });

  activateTab(0, { animateTransition: false });
  startAutoCycle();
}

// ==========================================================================
// 5. Project Gallery Filtering (GSAP Flip + aria-pressed + Live Announcer)
// ==========================================================================
function initGalleryFilter() {
  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      activeFilter = filter;
      const cards = gsap.utils.toArray('#galleryGrid .gallery-card');
      if (!cards.length) return;

      buttons.forEach(b => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      if (galleryBatchTriggers.length) {
        galleryBatchTriggers.forEach(t => t.kill());
        galleryBatchTriggers = [];
      }
      gsap.killTweensOf(cards);
      cards.forEach(card => {
        card.dataset.revealed = '1';
        gsap.set(card, { clearProps: 'y' });
        if (card.style.display !== 'none') {
          card.style.opacity = '1';
        }
      });

      let matchCount = 0;
      const dict = getDict(currentLang);

      if (prefersReducedMotion()) {
        cards.forEach(card => {
          const match = filter === 'all' || card.dataset.category === filter;
          if (match) matchCount += 1;
          card.style.display = match ? 'flex' : 'none';
          card.style.opacity = '1';
        });
        ScrollTrigger.refresh();
        announce(dict.a11y.filterAnnounce(matchCount, dict.archive.filterPlainNames[filter] || filter));
        return;
      }

      const state = Flip.getState(cards);

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        if (match) matchCount += 1;
        card.style.display = match ? 'flex' : 'none';
      });

      Flip.from(state, {
        duration: 0.45,
        scale: true,
        ease: 'power3.inOut',
        stagger: 0.025,
        onEnter: elements => gsap.fromTo(elements, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.32 }),
        onLeave: elements => gsap.to(elements, { opacity: 0, scale: 0.92, duration: 0.22 }),
        onComplete: () => ScrollTrigger.refresh()
      });

      announce(dict.a11y.filterAnnounce(matchCount, dict.archive.filterPlainNames[filter] || filter));
    });
  });
}

// ==========================================================================
// 6. Deep-Linkable Project Modal (<dialog>), Share Link, Touch Swipe & Lightbox
// ==========================================================================
function buildProjectUrl(projectId) {
  const url = new URL(window.location.href);
  if (projectId) {
    url.searchParams.set('project', projectId);
  } else {
    url.searchParams.delete('project');
  }
  return url.pathname + url.search + url.hash;
}

function getCanonicalShareUrl(projectId) {
  const base = `${window.location.origin}${window.location.pathname}?project=${encodeURIComponent(projectId)}`;
  return currentLang === 'en' ? `${base}&lang=en` : base;
}

function attachHorizontalSwipe(element, { onPrev, onNext }) {
  if (!element) return;
  let startX = 0;
  let startY = 0;
  let tracking = false;

  element.addEventListener(
    'touchstart',
    e => {
      if (e.touches.length !== 1) {
        tracking = false;
        return;
      }
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    },
    { passive: true }
  );

  element.addEventListener(
    'touchend',
    e => {
      if (!tracking || !e.changedTouches.length) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) onNext();
        else onPrev();
      }
    },
    { passive: true }
  );
}

async function closeTopLayer(dialog) {
  if (!dialog.open || dialog.hasAttribute('data-closing')) return;

  if (!prefersReducedMotion()) {
    dialog.setAttribute('data-closing', '');
    const dialogInner = dialog.querySelector('.dialog-inner');
    if (dialogInner) {
      if (activeDialogAnimation) {
        activeDialogAnimation.stop();
        activeDialogAnimation = null;
      }
      const anim = animate(dialogInner, { scale: [1, 0.94], opacity: [1, 0], y: [0, 10] }, { duration: 0.15 });
      activeDialogAnimation = anim;
      try {
        await anim.finished;
      } catch (_) {}
      if (activeDialogAnimation === anim) {
        activeDialogAnimation = null;
      }
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }

  if (dialog.open) {
    dialog.close();
  }
}

function getShareIconHTML(copied = false) {
  if (copied) {
    return `
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
    </svg>
  `;
}

function initProjectDialog() {
  const dialog = document.getElementById('projectDialog');
  const dialogInner = dialog ? dialog.querySelector('.dialog-inner') : null;
  const closeBtn = document.getElementById('dialogCloseBtn');
  const shareBtn = document.getElementById('dialogShareBtn');
  const catEl = document.getElementById('dialogCat');
  const mediaWrap = document.getElementById('dialogMediaWrap');
  const imgEl = document.getElementById('dialogImage');
  const prevBtn = document.getElementById('dialogPrevBtn');
  const nextBtn = document.getElementById('dialogNextBtn');
  const counterEl = document.getElementById('dialogCounter');
  const zoomBtn = document.getElementById('dialogZoomBtn');
  const captionEl = document.getElementById('dialogCaption');
  const thumbsEl = document.getElementById('dialogThumbs');
  const pingEl = document.getElementById('dialogPingHighlight');
  const actionsEl = document.getElementById('dialogActions');
  const videosEl = document.getElementById('dialogVideos');
  const titleEl = document.getElementById('dialogTitle');
  const subtitleEl = document.getElementById('dialogSubtitle');
  const descEl = document.getElementById('dialogDesc');
  const highlightsEl = document.getElementById('dialogHighlights');
  const tagsEl = document.getElementById('dialogTags');

  // Lightbox elements inside <dialog>
  const lightbox = document.getElementById('dialogLightbox');
  const lightboxStage = document.getElementById('lightboxStage');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
  const lightboxNextBtn = document.getElementById('lightboxNextBtn');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

  if (!dialog || !imgEl) {
    return {
      openProject: () => {},
      rerenderIfOpen: () => {},
      isOpen: () => false,
      isLightboxOpen: () => false,
      closeImmediateForCmdk: () => {},
      handleInitialDeepLink: () => {}
    };
  }

  let currentProject = null;
  let currentProjectId = null;
  let currentGallery = [];
  let currentCaptions = [];
  let currentIndex = 0;
  let lastTriggerEl = null;
  let pushedModalHistory = false;
  let closingFromPopstate = false;
  let suppressNextFocusRestore = false;
  let shareResetTimer = null;

  function resetShareBtn() {
    if (shareResetTimer) {
      clearTimeout(shareResetTimer);
      shareResetTimer = null;
    }
    if (!shareBtn) return;
    const dict = getDict(currentLang);
    shareBtn.classList.remove('is-copied');
    shareBtn.innerHTML = `${getShareIconHTML(false)}<span id="dialogShareText" data-i18n="dialog.share">${escapeHTML(dict.dialog.share)}</span>`;
  }

  function showSlide(index, { animateSlide = true } = {}) {
    if (!currentGallery.length) return;
    const total = currentGallery.length;
    currentIndex = ((index % total) + total) % total;

    const src = currentGallery[currentIndex];
    const caption = currentCaptions[currentIndex] || (currentProject ? currentProject.title : '');

    if (animateSlide && !prefersReducedMotion()) {
      gsap.fromTo(imgEl, { opacity: 0.35 }, { opacity: 1, duration: 0.22, ease: 'power2.out' });
    }

    const [imgW, imgH] = getImageDimensions(src);
    imgEl.src = src;
    imgEl.alt = caption;
    imgEl.width = imgW;
    imgEl.height = imgH;
    imgEl.hidden = false;

    const countLabel = `${currentIndex + 1} / ${total}`;
    if (counterEl) {
      counterEl.textContent = countLabel;
      counterEl.hidden = total <= 1;
    }

    if (captionEl) {
      captionEl.textContent = caption;
      captionEl.hidden = !caption;
    }

    if (prevBtn) prevBtn.hidden = total <= 1;
    if (nextBtn) nextBtn.hidden = total <= 1;

    const thumbBtns = thumbsEl ? Array.from(thumbsEl.querySelectorAll('.dialog-thumb-btn')) : [];
    thumbBtns.forEach((btn, idx) => {
      const isActive = idx === currentIndex;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-current', isActive ? 'true' : 'false');
      if (isActive) {
        btn.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          inline: 'center',
          block: 'nearest'
        });
      }
    });

    if (lightbox && !lightbox.hidden) {
      syncLightbox();
    }
  }

  function syncLightbox() {
    if (!lightbox || !lightboxImg || !currentGallery.length) return;
    const total = currentGallery.length;
    const src = currentGallery[currentIndex];
    const caption = currentCaptions[currentIndex] || (currentProject ? currentProject.title : '');
    const [imgW, imgH] = getImageDimensions(src);

    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxImg.width = imgW;
    lightboxImg.height = imgH;
    if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${total}`;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxPrevBtn) lightboxPrevBtn.hidden = total <= 1;
    if (lightboxNextBtn) lightboxNextBtn.hidden = total <= 1;
  }

  function openLightbox() {
    if (!lightbox || !currentGallery.length) return;
    syncLightbox();
    lightbox.hidden = false;
    if (dialogInner) dialogInner.inert = true;
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  }

  function closeLightbox({ restoreFocus = true } = {}) {
    if (dialogInner) dialogInner.inert = false;
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    if (restoreFocus && zoomBtn) {
      zoomBtn.focus();
    }
  }

  function findCardForProject(projectId) {
    if (!projectId) return null;
    const selectorId = typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(projectId) : projectId;
    const flagship = document.querySelector(`.flagship-item[data-project-id="${selectorId}"]`);
    if (flagship) return flagship;
    const gallery = document.querySelector(`.gallery-card[data-project-id="${selectorId}"]`);
    if (gallery && gallery.style.display !== 'none') return gallery;
    return null;
  }

  function cleanupOnClose() {
    const closedId = currentProjectId;

    if (videosEl) {
      videosEl.innerHTML = '';
      videosEl.hidden = true;
    }
    closeLightbox({ restoreFocus: false });
    resetShareBtn();

    const cmdkEl = document.getElementById('cmdkDialog');
    if (!cmdkEl || !cmdkEl.open) {
      document.body.classList.remove('dialog-open');
    }

    if (dialogInner) {
      dialogInner.inert = false;
      dialogInner.style.opacity = '';
      dialogInner.style.transform = '';
    }

    // URL cleanup on manual close (never mutate history on popstate-triggered close)
    if (!closingFromPopstate) {
      pushedModalHistory = false;
      const params = new URLSearchParams(window.location.search);
      if (params.has('project')) {
        window.history.replaceState(null, '', buildProjectUrl(null));
      }
    }
    closingFromPopstate = false;

    const triggerToRestore = lastTriggerEl;
    lastTriggerEl = null;
    currentProject = null;
    currentProjectId = null;

    if (suppressNextFocusRestore) {
      suppressNextFocusRestore = false;
      return;
    }

    if (
      triggerToRestore &&
      document.contains(triggerToRestore) &&
      !triggerToRestore.closest('dialog:not([open])') &&
      typeof triggerToRestore.focus === 'function'
    ) {
      triggerToRestore.focus({ preventScroll: true });
    } else if (closedId) {
      const card = findCardForProject(closedId);
      if (card) card.focus({ preventScroll: true });
    }
  }

  function populateProjectContent(projectId, { slideIndex = 0 } = {}) {
    const raw = PROJECTS_BY_ID[projectId];
    if (!raw) return false;

    const data = getLocalizedProject(raw, currentLang);
    const dict = getDict(currentLang);

    currentProject = data;
    currentProjectId = raw.id;
    currentGallery = data.gallery && data.gallery.length ? data.gallery : [data.image];
    currentCaptions = data.galleryCaptions && data.galleryCaptions.length ? data.galleryCaptions : [];
    currentIndex = Math.min(slideIndex, Math.max(0, currentGallery.length - 1));

    catEl.textContent = data.categoryName;
    titleEl.textContent = data.title;
    subtitleEl.textContent = data.subtitle;
    descEl.textContent = data.summary;

    // Render scrollable thumbnail filmstrip (only when 2+ images)
    if (thumbsEl) {
      if (currentGallery.length > 1) {
        thumbsEl.innerHTML = currentGallery
          .map((src, idx) => {
            const [thumbW, thumbH] = getImageDimensions(src);
            return `
            <button type="button" class="dialog-thumb-btn ${idx === currentIndex ? 'active' : ''}" data-slide-index="${idx}" aria-label="${escapeHTML(dict.dialog.thumbAria(idx + 1, currentGallery.length))}" aria-current="${idx === currentIndex ? 'true' : 'false'}">
              <img src="${escapeHTML(src)}" alt="${escapeHTML(currentCaptions[idx] || `${data.title} view ${idx + 1}`)}" width="${thumbW}" height="${thumbH}" loading="lazy" decoding="async" />
            </button>
          `;
          })
          .join('');

        thumbsEl.querySelectorAll('.dialog-thumb-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            showSlide(parseInt(btn.dataset.slideIndex || '0', 10), { animateSlide: true });
          });
        });
      } else {
        thumbsEl.innerHTML = '';
      }
    }

    showSlide(currentIndex, { animateSlide: false });

    // Render Action CTA Buttons (Live Demo / Live Site / GitHub / Client Status)
    if (actionsEl) {
      const actionLinks = [];
      if (data.liveUrl) {
        actionLinks.push(`
          <a href="${escapeHTML(data.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary dialog-action-btn">
            ${escapeHTML(data.liveLabel || 'Live Demo')} <span class="ext-arrow" aria-hidden="true">↗</span>
          </a>
        `);
      }
      if (data.repoUrl) {
        actionLinks.push(`
          <a href="${escapeHTML(data.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary dialog-action-btn">
            GitHub <span class="ext-arrow" aria-hidden="true">↗</span>
          </a>
        `);
      }
      if (actionLinks.length === 0 && data.statusBadge) {
        actionLinks.push(`
          <span class="dialog-status-pill">${escapeHTML(data.statusBadge)}</span>
        `);
      }

      if (actionLinks.length > 0) {
        actionsEl.innerHTML = actionLinks.join('');
        actionsEl.hidden = false;
      } else {
        actionsEl.innerHTML = '';
        actionsEl.hidden = true;
      }
    }

    // Render CCTV Ping Telemetry Scope Callout Box
    if (pingEl) {
      if (data.pingHighlight) {
        const h = data.pingHighlight;
        pingEl.hidden = false;
        pingEl.innerHTML = `
          <div class="ping-highlight-header">
            <span class="ping-highlight-title">
              <span class="ping-live-dot" aria-hidden="true"></span>
              <span>${escapeHTML(h.title)}</span>
            </span>
            <span class="ping-highlight-badge">${escapeHTML(dict.dialog.pingBadge)}</span>
          </div>

          <div class="ping-stats-grid">
            ${h.stats
              .map(
                s => `
              <div class="ping-stat-card ${escapeHTML(s.statusClass)}">
                <div class="ping-stat-count">${escapeHTML(s.count)}</div>
                <div class="ping-stat-label">${escapeHTML(s.label)}</div>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="ping-highlight-details">
            <div><strong>${escapeHTML(dict.dialog.pingScopeLabel)}</strong> ${escapeHTML(h.deviceCount)} ${escapeHTML(dict.dialog.pingCoveragePrefix)} ${escapeHTML(h.coverage)}</div>
            <div><strong>${escapeHTML(dict.dialog.pingIntervalLabel)}</strong> ${escapeHTML(h.interval)}</div>
            <div><strong>${escapeHTML(dict.dialog.pingAlertLabel)}</strong> ${escapeHTML(h.alertRule)}</div>
          </div>

          <div>
            <button type="button" class="ping-view-btn" id="btnViewPingImg">
              ${escapeHTML(dict.dialog.pingViewBtn)}
            </button>
          </div>
        `;

        const btnViewPing = pingEl.querySelector('#btnViewPingImg');
        if (btnViewPing && h.pingImage) {
          btnViewPing.addEventListener('click', () => {
            const targetIdx = currentGallery.indexOf(h.pingImage);
            if (targetIdx !== -1 && targetIdx !== currentIndex) {
              showSlide(targetIdx, { animateSlide: true });
              imgEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
            } else {
              openLightbox();
            }
          });
        }
      } else {
        pingEl.hidden = true;
        pingEl.innerHTML = '';
      }
    }

    // Render Accessible YouTube Video Cards & Inline Player
    if (videosEl) {
      if (data.videos && data.videos.length > 0) {
        videosEl.hidden = false;
        videosEl.innerHTML = `
          <h3>
            <svg width="20" height="20" fill="#ff0000" viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            <span>${escapeHTML(dict.dialog.videosHeading)}</span>
          </h3>
          <div class="video-grid">
            ${data.videos
              .map(
                (v, i) => `
              <div class="video-card" data-video-index="${i}">
                <div class="video-player-wrap">
                  <button type="button" class="video-poster-btn" data-embed-url="${escapeHTML(v.embedUrl)}" data-title="${escapeHTML(v.title)}" aria-label="${escapeHTML(dict.dialog.videoPlayAria(v.title))}">
                    <img src="${escapeHTML(v.thumbnail)}" alt="${escapeHTML(v.title)}" class="video-thumb-img" width="320" height="180" loading="lazy" decoding="async" />
                    <span class="video-play-overlay" aria-hidden="true">
                      <span class="video-play-button">
                        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                      </span>
                    </span>
                  </button>
                </div>
                <div class="video-card-footer">
                  <span class="video-card-title">${escapeHTML(v.title)}</span>
                  <a href="${escapeHTML(v.url)}" target="_blank" rel="noopener noreferrer" class="video-ext-link">${escapeHTML(dict.dialog.videoExtLink)} <span class="ext-arrow" aria-hidden="true">↗</span></a>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        `;

        videosEl.querySelectorAll('.video-poster-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const wrap = btn.closest('.video-player-wrap');
            if (!wrap) return;
            const embedUrl = btn.dataset.embedUrl;
            const title = btn.dataset.title;
            wrap.innerHTML = `
              <iframe
                src="${escapeHTML(embedUrl)}"
                title="${escapeHTML(title)}"
                loading="eager"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
              </iframe>
            `;
          });
        });
      } else {
        videosEl.hidden = true;
        videosEl.innerHTML = '';
      }
    }

    highlightsEl.innerHTML = data.highlights.map(h => `<li>${escapeHTML(h)}</li>`).join('');
    tagsEl.innerHTML = data.tags.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('');
    return true;
  }

  function openProject(projectId, triggerEl = null, { historyMode = 'push' } = {}) {
    if (!PROJECTS_BY_ID[projectId]) return;

    const wasOpen = dialog.open;

    if (dialog.hasAttribute('data-closing')) {
      dialog.removeAttribute('data-closing');
    }
    if (activeDialogAnimation) {
      activeDialogAnimation.stop();
      activeDialogAnimation = null;
    }
    if (dialogInner) {
      dialogInner.inert = false;
      dialogInner.style.opacity = '';
      dialogInner.style.transform = '';
    }
    closeLightbox({ restoreFocus: false });
    resetShareBtn();

    if (triggerEl !== undefined) {
      lastTriggerEl = triggerEl;
    }

    populateProjectContent(projectId, { slideIndex: 0 });

    if (historyMode === 'push') {
      const nextUrl = buildProjectUrl(projectId);
      if (!wasOpen) {
        window.history.pushState({ projectId }, '', nextUrl);
        pushedModalHistory = true;
      } else {
        window.history.replaceState({ projectId }, '', nextUrl);
      }
    } else if (historyMode === 'replace') {
      window.history.replaceState({ projectId }, '', buildProjectUrl(projectId));
    }

    document.body.classList.add('dialog-open');
    dialog.scrollTop = 0;
    if (!dialog.open) {
      dialog.showModal();
    }

    if (dialogInner && !prefersReducedMotion()) {
      const anim = animate(dialogInner, { scale: [0.94, 1], opacity: [0, 1], y: [12, 0] }, { type: 'spring', stiffness: 380, damping: 26 });
      activeDialogAnimation = anim;
      anim.finished
        .then(() => {
          if (activeDialogAnimation === anim) activeDialogAnimation = null;
        })
        .catch(() => {});
    }
  }

  function rerenderIfOpen() {
    if (!dialog.open || !currentProjectId) return;
    resetShareBtn();
    populateProjectContent(currentProjectId, { slideIndex: currentIndex });
  }

  function closeImmediateForCmdk() {
    if (!dialog.open) return;
    if (activeDialogAnimation) {
      activeDialogAnimation.stop();
      activeDialogAnimation = null;
    }
    dialog.removeAttribute('data-closing');
    suppressNextFocusRestore = true;
    dialog.close();
  }

  function handleInitialDeepLink() {
    const params = new URLSearchParams(window.location.search);
    const bootProject = params.get('project');
    if (!bootProject) return;

    if (PROJECTS_BY_ID[bootProject]) {
      pushedModalHistory = false;
      openProject(bootProject, null, { historyMode: 'none' });
    } else {
      window.history.replaceState(window.history.state, '', buildProjectUrl(null));
    }
  }

  // Share / Copy canonical project link
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      if (!currentProjectId) return;
      const shareUrl = getCanonicalShareUrl(currentProjectId);
      const ok = await copyToClipboard(shareUrl);
      if (!ok) return;

      const dict = getDict(currentLang);
      if (shareResetTimer) clearTimeout(shareResetTimer);

      shareBtn.classList.add('is-copied');
      shareBtn.innerHTML = `${getShareIconHTML(true)}<span id="dialogShareText">${escapeHTML(dict.dialog.shareCopied)}</span>`;
      showToast(dict.toast.linkCopied);

      if (!prefersReducedMotion()) {
        animate(shareBtn, { scale: [1, 1.08, 1] }, { type: 'spring', stiffness: 520, damping: 18 });
      }

      shareResetTimer = setTimeout(() => {
        resetShareBtn();
      }, 2200);
    });
  }

  // Modal Slide Prev/Next, Touch Swipe & Lightbox Controls
  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));
  if (zoomBtn) zoomBtn.addEventListener('click', openLightbox);
  imgEl.addEventListener('click', openLightbox);

  attachHorizontalSwipe(mediaWrap, {
    onPrev: () => {
      if (currentGallery.length > 1) showSlide(currentIndex - 1);
    },
    onNext: () => {
      if (currentGallery.length > 1) showSlide(currentIndex + 1);
    }
  });

  attachHorizontalSwipe(lightboxStage, {
    onPrev: () => {
      if (currentGallery.length > 1) showSlide(currentIndex - 1, { animateSlide: false });
    },
    onNext: () => {
      if (currentGallery.length > 1) showSlide(currentIndex + 1, { animateSlide: false });
    }
  });

  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener('click', e => {
      e.stopPropagation();
      showSlide(currentIndex - 1, { animateSlide: false });
    });
  }
  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener('click', e => {
      e.stopPropagation();
      showSlide(currentIndex + 1, { animateSlide: false });
    });
  }
  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', () => closeLightbox({ restoreFocus: true }));
  }
  if (lightboxStage) {
    lightboxStage.addEventListener('click', e => {
      if (e.target === lightboxStage) {
        closeLightbox({ restoreFocus: true });
      }
    });
  }

  // Open Modal via Click or Keyboard (Enter/Space) on BOTH Flagship & Gallery Cards
  document.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const trigger = e.target.closest('.flagship-item[data-project-id], .gallery-card[data-project-id]');
    if (trigger) {
      openProject(trigger.dataset.projectId, trigger, { historyMode: 'push' });
    }
  });

  document.addEventListener('keydown', e => {
    if (dialog.open) {
      if (e.key === 'Escape' && lightbox && !lightbox.hidden) {
        e.preventDefault();
        e.stopPropagation();
        closeLightbox({ restoreFocus: true });
        return;
      }
      if (currentGallery.length > 1) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          showSlide(currentIndex - 1);
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          showSlide(currentIndex + 1);
          return;
        }
      }
      return;
    }

    if (e.key === 'Enter' || e.key === ' ') {
      const trigger = e.target.closest('.flagship-item[data-project-id], .gallery-card[data-project-id]');
      if (trigger) {
        e.preventDefault();
        openProject(trigger.dataset.projectId, trigger, { historyMode: 'push' });
      }
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeTopLayer(dialog));
  }

  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    if (lightbox && !lightbox.hidden) {
      closeLightbox({ restoreFocus: true });
      return;
    }
    closeTopLayer(dialog);
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        closeTopLayer(dialog);
      }
    });
  }

  dialog.addEventListener('close', cleanupOnClose);

  // Browser Back/Forward (popstate) support without history traps
  window.addEventListener('popstate', () => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if ((urlLang === 'en' || urlLang === 'th') && urlLang !== currentLang) {
      applyLanguage(urlLang, { userTriggered: false, syncUrl: false });
    }

    const id = params.get('project');
    if (id && PROJECTS_BY_ID[id]) {
      if (!dialog.open || currentProjectId !== id) {
        pushedModalHistory = false;
        openProject(id, null, { historyMode: 'none' });
      }
    } else if (dialog.open) {
      pushedModalHistory = false;
      closingFromPopstate = true;
      closeTopLayer(dialog);
    }
  });

  return {
    openProject,
    rerenderIfOpen,
    isOpen: () => dialog.open,
    isLightboxOpen: () => Boolean(dialog.open && lightbox && !lightbox.hidden),
    closeImmediateForCmdk,
    handleInitialDeepLink,
    findCardForProject
  };
}

// ==========================================================================
// 7. Recruiter Quick Command Palette (Ctrl+K / ⌘K + WAI-ARIA 1.2 Combobox)
// ==========================================================================
const PROJECT_SEARCH_KEYWORDS = {
  'tts-ops-hub': 'tts erp 16 modules ops hub gis 505 ping boq rls supabase line bot hr ot payslip ระบบองค์กร ใบเสนอราคา คลังสินค้า สลิปเงินเดือน',
  'doc-studio': 'document studio inspection serial number sn 60 a4 auto layout pptx docx pdf powerpoint word firebase indexeddb playwright e2e client project เอกสาร ตรวจรับ จัดหน้า',
  'cru-ai-chatbot': 'chandra assist v2 aucc 2027 cru ai chatbot rag nosql firestore gas line oa gemini 2.5 flash groq llama 3.1 md5 cache 23.1 78.4 0.05 3.99 270 88.1 แชตบอต พี่จันทร วิชาการ วิจัย',
  'edpex-kpi-pwa': 'edpex kpi 95 pwa academic qa google apps script sheets oauth rbac pdf excel การศึกษา คณะศึกษาศาสตร์ ตัวชี้วัด',
  'tts-cctv-ping': 'cctv camera ping latency 505 14 police stations gis leaflet telemetry network กล้องวงจรปิด กล้องดับ แผนที่ ดาวเทียม สภ',
  'foresee-checkin': 'foresee field ops checkin liff line flex message supabase realtime canvas compression client project งานภาคสนาม ช่าง รายงานผล',
  'tts-wordpress': 'wordpress woocommerce php plugin b2b 10000 sku catalog astra line oa qr toptotalsystem เว็บไซต์ แค็ตตาล็อก สินค้า',
  'motion-zeroexter': 'motion graphics 3d 2d cinema 4d after effects youtube intro kinetic typography video zeroexter วิดีโอ แอนิเมชัน'
};

function getCmdIcon(type) {
  switch (type) {
    case 'project':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>`;
    case 'copy':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
    case 'mail':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`;
    case 'link':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`;
    case 'lang':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`;
    default:
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="9" x2="20" y2="9"></line><line x1="4" y1="15" x2="20" y2="15"></line><line x1="10" y1="3" x2="8" y2="21"></line><line x1="16" y1="3" x2="14" y2="21"></line></svg>`;
  }
}

function initCommandPalette() {
  const dialog = document.getElementById('cmdkDialog');
  const trigger = document.getElementById('cmdkTrigger');
  const kbdEl = document.getElementById('cmdkKbd');
  const input = document.getElementById('cmdkInput');
  const listEl = document.getElementById('cmdkList');
  const closeBtn = document.getElementById('cmdkCloseBtn');

  if (kbdEl) {
    kbdEl.textContent = isApplePlatform ? '⌘K' : 'Ctrl K';
  }
  if (trigger) {
    const dict = getDict(currentLang);
    trigger.setAttribute('title', `${dict.a11y.cmdkTriggerTitle} (${isApplePlatform ? '⌘K' : 'Ctrl+K'})`);
  }

  if (!dialog || !input || !listEl) {
    return { open: () => {}, close: () => {}, isOpen: () => false, refreshLanguage: () => {} };
  }

  let visibleCommands = [];
  let activeIndex = 0;
  let lastFocusEl = null;
  let suppressCloseFocusRestore = false;

  function buildGroups() {
    const dict = getDict(currentLang);
    const itemsDict = dict.cmdk.items;

    const projectCommands = PROJECTS.map(raw => {
      const loc = getLocalizedProject(raw, currentLang);
      const enObj = raw.en || {};
      let badge = '';
      let badgeClass = '';

      if (raw.videos && raw.videos.length > 0) {
        badge = `▶ ${raw.videos.length} Videos`;
        badgeClass = 'is-video';
      } else if (raw.liveUrl) {
        badge = loc.liveLabel || 'Live';
        badgeClass = 'is-live';
      } else if (loc.statusBadge) {
        badge = loc.statusBadge;
      } else if (raw.gallery && raw.gallery.length > 1) {
        badge = `${raw.gallery.length} Screens`;
      } else if (raw.id === 'tts-cctv-ping') {
        badge = currentLang === 'en' ? '505 Nodes' : '505 จุด';
      } else {
        badge = raw.year;
      }

      const haystack = [
        raw.id,
        raw.title,
        raw.subtitle,
        raw.categoryName,
        enObj.title || '',
        enObj.subtitle || '',
        enObj.categoryName || '',
        (raw.tags || []).join(' '),
        PROJECT_SEARCH_KEYWORDS[raw.id] || ''
      ]
        .join(' ')
        .toLowerCase();

      return {
        id: `proj-${raw.id}`,
        icon: 'project',
        label: loc.title,
        sub: loc.subtitle,
        badge,
        badgeClass,
        haystack,
        action: () => {
          closePalette({ restoreFocus: false });
          const card = modalApi ? modalApi.findCardForProject(raw.id) : null;
          if (modalApi) {
            modalApi.openProject(raw.id, card, { historyMode: 'push' });
          }
        }
      };
    });

    const contactCommands = [
      {
        id: 'copy-email',
        icon: 'copy',
        ...itemsDict.copyEmail,
        haystack: `copy email mail อีเมล คัดลอก ${CONTACT_EMAIL} gmail contact ติดต่อ`.toLowerCase(),
        action: async () => {
          closePalette({ restoreFocus: true });
          const ok = await copyToClipboard(CONTACT_EMAIL);
          if (ok) showToast(getDict(currentLang).toast.emailCopied);
        }
      },
      {
        id: 'copy-phone',
        icon: 'copy',
        ...itemsDict.copyPhone,
        haystack: `copy phone tel call mobile เบอร์ โทร คัดลอก ${CONTACT_PHONE_RAW} ${CONTACT_PHONE_DISPLAY} contact ติดต่อ`.toLowerCase(),
        action: async () => {
          closePalette({ restoreFocus: true });
          const ok = await copyToClipboard(CONTACT_PHONE_RAW);
          if (ok) showToast(getDict(currentLang).toast.phoneCopied);
        }
      },
      {
        id: 'copy-line',
        icon: 'copy',
        ...itemsDict.copyLine,
        haystack: `copy line id ไลน์ คัดลอก ${CONTACT_LINE_ID} contact ติดต่อ`.toLowerCase(),
        action: async () => {
          closePalette({ restoreFocus: true });
          const ok = await copyToClipboard(CONTACT_LINE_ID);
          if (ok) showToast(getDict(currentLang).toast.lineCopied);
        }
      },
      {
        id: 'open-mailto',
        icon: 'mail',
        ...itemsDict.openMailto,
        haystack: `mailto send compose email ส่งอีเมล เมล ${CONTACT_EMAIL} contact ติดต่อ`.toLowerCase(),
        action: () => {
          closePalette({ restoreFocus: true });
          window.location.href = `mailto:${CONTACT_EMAIL}`;
        }
      }
    ];

    const linkCommands = [
      {
        id: 'link-edpex',
        icon: 'link',
        ...itemsDict.demoEdpex,
        badgeClass: 'is-live',
        haystack: 'live portal edpex 95 kpi pwa dashboard การศึกษา เดโม'.toLowerCase(),
        action: () => openExternalFromCmdk('https://edpex-pwa-dashboard.vercel.app')
      },
      {
        id: 'link-cru-chatbot',
        icon: 'link',
        ...itemsDict.repoCruChatbot,
        haystack: 'github repo chandra assist v2 aucc 2027 cru chatbot rag firestore nextjs gemini groq แชตบอต วิจัย'.toLowerCase(),
        action: () => openExternalFromCmdk('https://github.com/Ghoth9/cru-line-chatbot')
      },
      {
        id: 'link-tts-b2b',
        icon: 'link',
        ...itemsDict.demoTtsB2b,
        badgeClass: 'is-live',
        haystack: 'live site tts top total system toptotalsystem wordpress woocommerce b2b sku 10000 เว็บไซต์'.toLowerCase(),
        action: () => openExternalFromCmdk('https://toptotalsystem.co.th')
      },
      {
        id: 'link-github',
        icon: 'link',
        ...itemsDict.profileGithub,
        haystack: 'github profile repos source code ghoth9 ซอร์สโค้ด โค้ด กิตฮับ'.toLowerCase(),
        action: () => openExternalFromCmdk('https://github.com/Ghoth9')
      },
      {
        id: 'link-linkedin',
        icon: 'link',
        ...itemsDict.profileLinkedin,
        haystack: 'linkedin profile resume cv work experience nonpawit sensad โปรไฟล์ ประวัติ'.toLowerCase(),
        action: () => openExternalFromCmdk('https://www.linkedin.com/in/nonpawit-sensad-121b38431/')
      }
    ];

    const navCommands = [
      {
        id: 'nav-lang',
        icon: 'lang',
        ...itemsDict.toggleLang,
        haystack: 'language lang switch toggle thai english th en ภาษา ไทย อังกฤษ สลับภาษา'.toLowerCase(),
        action: () => {
          const nextLang = currentLang === 'th' ? 'en' : 'th';
          closePalette({ restoreFocus: true });
          applyLanguage(nextLang, { userTriggered: true });
          showToast(getDict(nextLang).toast.langSwitched);
        }
      },
      {
        id: 'nav-flagship',
        icon: 'nav',
        ...itemsDict.jumpFlagship,
        haystack: 'flagship featured case studies 01 ผลงานเด่น ไฮไลต์ เคสหลัก'.toLowerCase(),
        action: () => jumpToSection('#flagship')
      },
      {
        id: 'nav-index',
        icon: 'nav',
        ...itemsDict.jumpArchive,
        haystack: 'project archive gallery all 8 02 คลังโปรเจกต์ ผลงานทั้งหมด'.toLowerCase(),
        action: () => jumpToSection('#index')
      },
      {
        id: 'nav-capabilities',
        icon: 'nav',
        ...itemsDict.jumpCapabilities,
        haystack: 'capabilities skills tech stack tools 03 ความเชี่ยวชาญ เครื่องมือ ทักษะ'.toLowerCase(),
        action: () => jumpToSection('#capabilities')
      },
      {
        id: 'nav-story',
        icon: 'nav',
        ...itemsDict.jumpStory,
        haystack: 'story background milestones about resume gpax 04 ประวัติ เส้นทาง เบื้องหลัง'.toLowerCase(),
        action: () => jumpToSection('#story')
      },
      {
        id: 'nav-contact',
        icon: 'nav',
        ...itemsDict.jumpContact,
        haystack: 'contact email phone line availability hire location 05 ติดต่อ ช่องทางติดต่อ พร้อมเริ่มงาน'.toLowerCase(),
        action: () => jumpToSection('#contact')
      }
    ];

    return [
      { key: 'projects', title: dict.cmdk.groups.projects(projectCommands.length), items: projectCommands },
      { key: 'contact', title: dict.cmdk.groups.contact, items: contactCommands },
      { key: 'links', title: dict.cmdk.groups.links, items: linkCommands },
      { key: 'nav', title: dict.cmdk.groups.nav, items: navCommands }
    ];
  }

  function openExternalFromCmdk(url) {
    closePalette({ restoreFocus: true });
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function jumpToSection(selector) {
    closePalette({ restoreFocus: false });
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function syncActiveOption({ scrollIntoView = false } = {}) {
    const optionEls = Array.from(listEl.querySelectorAll('.cmdk-option'));
    let activeId = '';

    optionEls.forEach((el, idx) => {
      const selected = idx === activeIndex;
      el.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected) {
        activeId = el.id;
        if (scrollIntoView) {
          el.scrollIntoView({ block: 'nearest' });
        }
      }
    });

    if (activeId) {
      input.setAttribute('aria-activedescendant', activeId);
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  }

  function renderList(query = '') {
    const dict = getDict(currentLang);
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const groups = buildGroups();

    visibleCommands = [];
    let flatIdx = 0;
    const htmlChunks = [];

    groups.forEach(group => {
      const matched = tokens.length
        ? group.items.filter(item => tokens.every(tok => item.haystack.includes(tok)))
        : group.items;

      if (!matched.length) return;

      const groupTitle = group.key === 'projects' ? dict.cmdk.groups.projects(matched.length) : group.title;
      const headingId = `cmdk-group-${group.key}`;

      const optionsHtml = matched
        .map(item => {
          const idx = flatIdx;
          flatIdx += 1;
          visibleCommands.push(item);
          const badgeHtml = item.badge
            ? `<span class="cmdk-option-badge ${escapeHTML(item.badgeClass || '')}">${escapeHTML(item.badge)}</span>`
            : '';

          return `
            <div id="cmdk-opt-${idx}" class="cmdk-option" role="option" aria-selected="${idx === 0 ? 'true' : 'false'}" data-cmd-index="${idx}">
              <div class="cmdk-option-main">
                <span class="cmdk-option-icon">${getCmdIcon(item.icon)}</span>
                <div class="cmdk-option-text">
                  <span class="cmdk-option-label">${escapeHTML(item.label)}</span>
                  <span class="cmdk-option-sub">${escapeHTML(item.sub)}</span>
                </div>
              </div>
              ${badgeHtml}
            </div>
          `;
        })
        .join('');

      htmlChunks.push(`
        <div class="cmdk-group" role="group" aria-labelledby="${headingId}">
          <div class="cmdk-group-heading" id="${headingId}">${escapeHTML(groupTitle)}</div>
          ${optionsHtml}
        </div>
      `);
    });

    if (!htmlChunks.length) {
      listEl.innerHTML = `<div class="cmdk-empty">${escapeHTML(dict.cmdk.empty(query.trim()))}</div>`;
      activeIndex = -1;
      input.removeAttribute('aria-activedescendant');
      return;
    }

    listEl.innerHTML = htmlChunks.join('');
    activeIndex = 0;
    syncActiveOption({ scrollIntoView: false });
  }

  function openPalette(triggerEl = null) {
    if (dialog.open) return;
    if (modalApi && modalApi.isLightboxOpen()) return;
    if (modalApi && modalApi.isOpen()) {
      modalApi.closeImmediateForCmdk();
    }

    lastFocusEl = triggerEl || document.activeElement;
    input.value = '';
    renderList('');
    document.body.classList.add('dialog-open');
    dialog.showModal();
    listEl.scrollTop = 0;
    input.focus();
  }

  function closePalette({ restoreFocus = true } = {}) {
    if (!dialog.open) return;
    suppressCloseFocusRestore = !restoreFocus;
    dialog.close();
  }

  if (trigger) {
    trigger.addEventListener('click', () => openPalette(trigger));
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => closePalette({ restoreFocus: true }));
  }

  input.addEventListener('input', () => {
    renderList(input.value);
    listEl.scrollTop = 0;
  });

  input.addEventListener('keydown', e => {
    const count = visibleCommands.length;

    if (e.key === 'Escape') {
      e.preventDefault();
      closePalette({ restoreFocus: true });
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!count) return;
      activeIndex = (activeIndex + 1) % count;
      syncActiveOption({ scrollIntoView: true });
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!count) return;
      activeIndex = (activeIndex - 1 + count) % count;
      syncActiveOption({ scrollIntoView: true });
      return;
    }

    if (e.key === 'Home') {
      if (!count) return;
      e.preventDefault();
      activeIndex = 0;
      syncActiveOption({ scrollIntoView: true });
      return;
    }

    if (e.key === 'End') {
      if (!count) return;
      e.preventDefault();
      activeIndex = count - 1;
      syncActiveOption({ scrollIntoView: true });
      return;
    }

    if (e.key === 'Enter') {
      if (count > 0 && activeIndex >= 0 && activeIndex < count) {
        e.preventDefault();
        visibleCommands[activeIndex].action();
      }
    }
  });

  listEl.addEventListener('mousemove', e => {
    const opt = e.target.closest('.cmdk-option');
    if (!opt) return;
    const idx = parseInt(opt.dataset.cmdIndex || '-1', 10);
    if (idx >= 0 && idx !== activeIndex) {
      activeIndex = idx;
      syncActiveOption({ scrollIntoView: false });
    }
  });

  listEl.addEventListener('click', e => {
    const opt = e.target.closest('.cmdk-option');
    if (!opt) return;
    const idx = parseInt(opt.dataset.cmdIndex || '-1', 10);
    if (idx >= 0 && visibleCommands[idx]) {
      visibleCommands[idx].action();
    }
  });

  // Fallback outside click for browsers without closedby="any"
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        closePalette({ restoreFocus: true });
      }
    });
  }

  dialog.addEventListener('close', () => {
    const projectDialogEl = document.getElementById('projectDialog');
    if (!projectDialogEl || !projectDialogEl.open) {
      document.body.classList.remove('dialog-open');
    }
    const targetToFocus = lastFocusEl;
    lastFocusEl = null;

    if (suppressCloseFocusRestore) {
      suppressCloseFocusRestore = false;
      return;
    }
    if (
      targetToFocus &&
      document.contains(targetToFocus) &&
      !targetToFocus.closest('dialog:not([open])') &&
      typeof targetToFocus.focus === 'function'
    ) {
      targetToFocus.focus({ preventScroll: true });
    } else if (trigger) {
      trigger.focus({ preventScroll: true });
    }
  });

  // Global Ctrl+K / ⌘K shortcut
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      if (modalApi && modalApi.isLightboxOpen()) return;
      e.preventDefault();
      if (dialog.open) {
        closePalette({ restoreFocus: true });
      } else {
        openPalette(document.activeElement);
      }
    }
  });

  return {
    open: openPalette,
    close: closePalette,
    isOpen: () => dialog.open,
    refreshLanguage: () => {
      if (dialog.open) {
        renderList(input.value);
      }
    }
  };
}

// ==========================================================================
// 8. Header Mobile Menu, Unified Scroll Spy & Floating Mac Island Dock
// ==========================================================================
function initNavigationAndDock() {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const header = document.getElementById('navbar');
  const topNavItems = Array.from(document.querySelectorAll('.nav-link'));

  const dockWrap = document.getElementById('framerDock');
  const dockInner = document.getElementById('framerDockInner');
  const dockItems = dockInner ? Array.from(dockInner.querySelectorAll('.framer-dock-item[data-dock-section]')) : [];
  const allDockItems = dockInner ? Array.from(dockInner.querySelectorAll('.framer-dock-item')) : [];
  const scrollTopBtn = document.getElementById('dockScrollTop');
  const progressBar = document.getElementById('scrollProgressBar');

  function refreshMenuAria() {
    if (!navLinks || !navToggle) return;
    const dict = getDict(currentLang);
    const isOpen = navLinks.classList.contains('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    navToggle.setAttribute('aria-label', isOpen ? dict.a11y.navCloseAria : dict.a11y.navOpenAria);
  }

  function setMobileMenu(open) {
    if (!navLinks || !navToggle) return;
    navLinks.classList.toggle('open', open);
    refreshMenuAria();
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      setMobileMenu(!navLinks.classList.contains('open'));
    });

    topNavItems.forEach(link => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('click', e => {
      if (navLinks.classList.contains('open') && header && !header.contains(e.target)) {
        setMobileMenu(false);
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        setMobileMenu(false);
        navToggle.focus();
      }
    });

    mobileNavQuery.addEventListener('change', e => {
      if (!e.matches && navLinks.classList.contains('open')) {
        setMobileMenu(false);
      }
    });
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      if (!prefersReducedMotion()) {
        animate(scrollTopBtn, { scale: [1, 0.86, 1.16, 1] }, { type: 'spring', stiffness: 500, damping: 16 });
      }
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  function resetDockItemScales() {
    allDockItems.forEach(item => {
      if (prefersReducedMotion()) {
        item.style.transform = '';
      } else {
        animate(item, { scale: 1, y: 0 }, { type: 'spring', stiffness: 420, damping: 18 });
      }
    });
  }

  if (dockInner && allDockItems.length > 0) {
    dockInner.addEventListener('mousemove', e => {
      if (prefersReducedMotion() || !desktopDockQuery.matches || !finePointerQuery.matches) return;

      const maxDistance = 110;
      allDockItems.forEach(item => {
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.left + rect.width / 2;
        const distance = Math.abs(e.clientX - itemCenter);
        if (distance < maxDistance) {
          const power = 1 - distance / maxDistance;
          const scale = 1 + 0.32 * power;
          const y = -6 * power;
          animate(item, { scale, y }, { type: 'spring', stiffness: 400, damping: 22 });
        } else {
          animate(item, { scale: 1, y: 0 }, { type: 'spring', stiffness: 440, damping: 18 });
        }
      });
    });

    dockInner.addEventListener('mouseleave', resetDockItemScales);

    desktopDockQuery.addEventListener('change', e => {
      if (!e.matches) resetDockItemScales();
    });
  }

  const navSectionIds = ['flagship', 'index', 'capabilities', 'story', 'contact'];
  const dockSectionIds = ['hero', 'flagship', 'index', 'capabilities', 'contact'];

  function resolveActiveId(sectionIds, { allowEmptyAtTop = false } = {}) {
    const scrollY = window.scrollY;
    const viewportBottom = scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    if (docHeight > window.innerHeight && viewportBottom >= docHeight - 40) {
      return 'contact';
    }

    if (allowEmptyAtTop && scrollY < 140) {
      return null;
    }

    const triggerLine = 190;
    let activeId = allowEmptyAtTop ? null : sectionIds[0];

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= triggerLine) {
        activeId = id;
      }
    }

    return activeId;
  }

  let rafPending = false;

  function updateScrollState() {
    rafPending = false;
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar) {
      const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollY / maxScroll) * 100)) : 0;
      progressBar.style.width = `${progress}%`;
    }

    if (dockWrap) {
      const shouldShow = scrollY > 280;
      dockWrap.classList.toggle('visible', shouldShow);
      dockWrap.inert = !shouldShow;
    }

    const activeNavId = resolveActiveId(navSectionIds, { allowEmptyAtTop: true });
    topNavItems.forEach(link => {
      const isMatch = activeNavId !== null && link.dataset.section === activeNavId;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    const activeDockId = resolveActiveId(dockSectionIds, { allowEmptyAtTop: false });
    dockItems.forEach(item => {
      const isMatch = item.dataset.dockSection === activeDockId;
      item.classList.toggle('active', isMatch);
    });
  }

  function requestScrollUpdate() {
    if (!rafPending) {
      rafPending = true;
      window.requestAnimationFrame(updateScrollState);
    }
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  refreshMenuAria();
  updateScrollState();

  return { refreshMenuAria };
}

// ==========================================================================
// 9. One-Click Copy to Clipboard (Bilingual Labels + Live Announcer)
// ==========================================================================
function getCopyBtnHTML(copied = false) {
  const dict = getDict(currentLang);
  if (copied) {
    return `
      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      <span>${escapeHTML(dict.contact.copied)}</span>
    `;
  }
  return `
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
    <span>${escapeHTML(dict.contact.copy)}</span>
  `;
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      // Fallback below
    }
  }
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-999999px';
  textArea.style.top = '-999999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    const successful = document.execCommand('copy');
    textArea.remove();
    return successful;
  } catch (_) {
    textArea.remove();
    return false;
  }
}

function initCopyButtons() {
  const resetTimers = new WeakMap();
  const buttons = Array.from(document.querySelectorAll('.copy-btn'));

  function refreshLabels() {
    const dict = getDict(currentLang);
    buttons.forEach(btn => {
      const kind = btn.dataset.copyKind;
      if (kind === 'email') {
        btn.setAttribute('title', dict.contact.copyTitles.email);
        btn.setAttribute('aria-label', dict.a11y.copyEmailAria);
      } else if (kind === 'phone') {
        btn.setAttribute('title', dict.contact.copyTitles.phone);
        btn.setAttribute('aria-label', dict.a11y.copyPhoneAria);
      } else if (kind === 'line') {
        btn.setAttribute('title', dict.contact.copyTitles.line);
        btn.setAttribute('aria-label', dict.a11y.copyLineAria);
      }
      btn.innerHTML = getCopyBtnHTML(btn.classList.contains('copied'));
    });
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', async e => {
      e.preventDefault();
      e.stopPropagation();

      const val = btn.dataset.copy;
      if (!val) return;

      const success = await copyToClipboard(val);
      if (!success) return;

      if (!prefersReducedMotion()) {
        animate(btn, { scale: [1, 1.22, 0.96, 1] }, { type: 'spring', stiffness: 580, damping: 14 });
      }

      const prevTimer = resetTimers.get(btn);
      if (prevTimer) clearTimeout(prevTimer);

      btn.innerHTML = getCopyBtnHTML(true);
      btn.classList.add('copied');

      const dict = getDict(currentLang);
      const kind = btn.dataset.copyKind;
      if (kind === 'email') announce(dict.toast.emailCopied);
      else if (kind === 'phone') announce(dict.toast.phoneCopied);
      else if (kind === 'line') announce(dict.toast.lineCopied);

      const timerId = setTimeout(() => {
        btn.innerHTML = getCopyBtnHTML(false);
        btn.classList.remove('copied');
        resetTimers.delete(btn);
      }, 2200);

      resetTimers.set(btn, timerId);
    });
  });

  refreshLabels();
  return { refreshLabels };
}

// ==========================================================================
// 10. Framer Motion Spring Magnetic Elements & Unified Card Spotlights/Tilt
// ==========================================================================
function initFramerMagneticElements() {
  const magneticTargets = Array.from(
    document.querySelectorAll('.btn-primary, .btn-secondary, .copy-btn, .filter-btn, .brand')
  ).filter(el => !el.closest('dialog'));

  magneticTargets.forEach(el => {
    el.addEventListener('mousemove', e => {
      if (prefersReducedMotion() || !finePointerQuery.matches) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.26;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.26;
      animate(el, { x, y, scale: 1.025 }, { type: 'spring', stiffness: 360, damping: 22 });
    });

    el.addEventListener('mouseleave', () => {
      if (prefersReducedMotion()) {
        el.style.transform = '';
        return;
      }
      animate(el, { x: 0, y: 0, scale: 1 }, { type: 'spring', stiffness: 450, damping: 16 });
    });
  });
}

function initCardSpotlights() {
  const interactiveCards = Array.from(
    document.querySelectorAll('.flagship-item, .gallery-card, .cap-card, #heroWorkbench')
  );
  attachCardInteractiveEffects(interactiveCards);

  document.querySelectorAll('.contact-item').forEach(card => {
    card.addEventListener('mousemove', e => {
      if (!finePointerQuery.matches) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });
}

// ==========================================================================
// Boot
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  if (currentLang === 'en') {
    applyLanguage('en', { userTriggered: false, skipGallery: true, syncUrl: false });
  } else {
    syncProjectCounts();
    syncLangToggleVisual();
  }

  renderProjectGallery({ preserveState: false });
  delete document.documentElement.dataset.langPending;

  initWorkbench();
  initGalleryFilter();
  modalApi = initProjectDialog();
  navApi = initNavigationAndDock();
  copyButtonsApi = initCopyButtons();
  cmdkApi = initCommandPalette();
  initLangToggle();
  initCardSpotlights();
  initGSAPAnimations();
  initFramerMagneticElements();

  // Handle ?project=<id> deep-link boot cleanly after DOM & modal setup
  modalApi.handleInitialDeepLink();
});
