import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { animate, stagger } from 'motion';
import { PROJECTS } from './projects.js';

gsap.registerPlugin(ScrollTrigger, Flip);

const PROJECTS_BY_ID = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
let galleryBatchTriggers = [];
let activeDialogAnimation = null;

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
const desktopDockQuery = window.matchMedia('(min-width: 641px)');
const mobileNavQuery = window.matchMedia('(max-width: 860px)');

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

// ==========================================================================
// 1. Dynamic Project Counts & Gallery Rendering (All 8 Projects)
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
    dockIndexLink.setAttribute('data-tooltip', `คลังโปรเจกต์ทั้งหมด (${counts.all} ผลงาน)`);
  }
}

function renderProjectGallery() {
  const container = document.getElementById('galleryGrid');
  if (!container) return;

  container.innerHTML = PROJECTS.map(p => {
    const [imgW, imgH] = getImageDimensions(p.image);
    let statusBadge = '';
    if (p.videos && p.videos.length > 0) {
      statusBadge = `<span class="gallery-live-badge is-video">▶ ${p.videos.length} Videos</span>`;
    } else if (p.liveUrl) {
      statusBadge = `<span class="gallery-live-badge is-live"><span class="live-dot" aria-hidden="true"></span>${escapeHTML(p.liveLabel || 'Live')}</span>`;
    }

    return `
      <article class="gallery-card" data-category="${escapeHTML(p.category)}" data-project-id="${escapeHTML(p.id)}" tabindex="0" role="button" aria-label="ดูรายละเอียด ${escapeHTML(p.title)}">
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
            <span class="open-detail-label">ดูรูปและข้อมูล <span class="ext-arrow" aria-hidden="true">↗</span></span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ==========================================================================
// 2. GSAP Choreographed Animations (Full Reduced-Motion Compliance)
// ==========================================================================
function initGSAPAnimations() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 2.1 Hero Entrance Timeline
    const heroTl = gsap.timeline({
      defaults: { ease: 'power3.out', duration: 0.7 }
    });

    heroTl
      .from('#heroHeadline', { y: 26, opacity: 0 })
      .from('#heroDesc', { y: 18, opacity: 0 }, '-=0.45')
      .from('#heroCta .btn', { y: 14, opacity: 0, stagger: 0.09 }, '-=0.4')
      .from('.fact-box', { y: 14, opacity: 0, stagger: 0.08 }, '-=0.4')
      .from('#heroWorkbench', { x: 24, opacity: 0, duration: 0.75 }, '-=0.55');

    // 2.2 Animated Number Counters (Supports integers and fixed decimals like 3.38)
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

    // 2.3 Section Headers Scroll Reveal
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

    // 2.4 Flagship Case Studies Scroll Reveal & Collision-Free Scrub Parallax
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

    // 2.5 Gallery Cards Staggered Batch Reveal (Guarded against double-fade after filter)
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

    // 2.6 Capabilities & Milestones Reveal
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

    // 2.7 Subtle Interactive 3D Tilt on Desktop Fine Pointers Only
    if (finePointerQuery.matches) {
      const tiltCards = document.querySelectorAll('.flagship-item, .gallery-card, .cap-card, #heroWorkbench');
      tiltCards.forEach(card => {
        const xTo = gsap.quickTo(card, 'rotationY', { duration: 0.38, ease: 'power2.out' });
        const yTo = gsap.quickTo(card, 'rotationX', { duration: 0.38, ease: 'power2.out' });

        card.addEventListener('mousemove', e => {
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
      });
    }
  });
}

// ==========================================================================
// 3. Hero Workbench Switcher (Stacked ARIA Panels + IntersectionObserver Pause)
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

  // Sync ARIA state without triggering animation on initial boot (prevents load flash)
  activateTab(0, { animateTransition: false });
  startAutoCycle();
}

// ==========================================================================
// 4. Project Gallery Filtering (GSAP Flip + aria-pressed + Reduced Motion)
// ==========================================================================
function initGalleryFilter() {
  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = gsap.utils.toArray('.gallery-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      buttons.forEach(b => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      // Prevent ScrollTrigger.batch from re-hiding/double-fading unrevealed cards on filter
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

      if (prefersReducedMotion()) {
        cards.forEach(card => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.style.display = match ? 'flex' : 'none';
          card.style.opacity = '1';
        });
        ScrollTrigger.refresh();
        return;
      }

      const state = Flip.getState(cards);

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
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
    });
  });
}

// ==========================================================================
// 5. Senior-Grade Project Modal (<dialog>), Filmstrip, Lightbox & YouTube
// ==========================================================================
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

function initProjectDialog() {
  const dialog = document.getElementById('projectDialog');
  const dialogInner = dialog ? dialog.querySelector('.dialog-inner') : null;
  const closeBtn = document.getElementById('dialogCloseBtn');
  const catEl = document.getElementById('dialogCat');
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

  if (!dialog || !imgEl) return;

  let currentProject = null;
  let currentGallery = [];
  let currentCaptions = [];
  let currentIndex = 0;
  let lastTriggerEl = null;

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

    // Sync active filmstrip thumbnail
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

    // Keep lightbox synced if open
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

  function cleanupOnClose() {
    // Always unmount YouTube iframes immediately to prevent background audio leak!
    if (videosEl) {
      videosEl.innerHTML = '';
      videosEl.hidden = true;
    }
    closeLightbox({ restoreFocus: false });
    document.body.classList.remove('dialog-open');

    if (dialogInner) {
      dialogInner.inert = false;
      dialogInner.style.opacity = '';
      dialogInner.style.transform = '';
    }

    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function openProject(projectId, triggerEl = null) {
    const data = PROJECTS_BY_ID[projectId];
    if (!data) return;

    // Cancel any in-flight close animation to prevent fast-reopen race conditions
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

    currentProject = data;
    lastTriggerEl = triggerEl || document.activeElement;
    currentGallery = data.gallery && data.gallery.length ? data.gallery : [data.image];
    currentCaptions = data.galleryCaptions && data.galleryCaptions.length ? data.galleryCaptions : [];
    currentIndex = 0;

    catEl.textContent = data.categoryName;
    titleEl.textContent = data.title;
    subtitleEl.textContent = data.subtitle;
    descEl.textContent = data.summary;

    // Render scrollable thumbnail filmstrip (only when 2+ images)
    if (thumbsEl) {
      if (currentGallery.length > 1) {
        thumbsEl.innerHTML = currentGallery.map((src, idx) => {
          const [thumbW, thumbH] = getImageDimensions(src);
          return `
          <button type="button" class="dialog-thumb-btn ${idx === 0 ? 'active' : ''}" data-slide-index="${idx}" aria-label="ดูภาพที่ ${idx + 1} จาก ${currentGallery.length}" aria-current="${idx === 0 ? 'true' : 'false'}">
            <img src="${escapeHTML(src)}" alt="${escapeHTML(currentCaptions[idx] || `${data.title} view ${idx + 1}`)}" width="${thumbW}" height="${thumbH}" loading="lazy" decoding="async" />
          </button>
        `;
        }).join('');

        thumbsEl.querySelectorAll('.dialog-thumb-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            showSlide(parseInt(btn.dataset.slideIndex || '0', 10), { animateSlide: true });
          });
        });
      } else {
        thumbsEl.innerHTML = '';
      }
    }

    showSlide(0, { animateSlide: false });

    // Render Action CTA Buttons (Live Demo / Live Site / GitHub)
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
            <span class="ping-highlight-badge">Auto-Ping ทุก 2 นาที</span>
          </div>

          <div class="ping-stats-grid">
            ${h.stats.map(s => `
              <div class="ping-stat-card ${escapeHTML(s.statusClass)}">
                <div class="ping-stat-count">${escapeHTML(s.count)}</div>
                <div class="ping-stat-label">${escapeHTML(s.label)}</div>
              </div>
            `).join('')}
          </div>

          <div class="ping-highlight-details">
            <div><strong>ขอบเขตอุปกรณ์:</strong> ${escapeHTML(h.deviceCount)} ครอบคลุม ${escapeHTML(h.coverage)}</div>
            <div><strong>รอบตรวจเช็ค:</strong> ${escapeHTML(h.interval)}</div>
            <div><strong>เงื่อนไขการแจ้งเตือน:</strong> ${escapeHTML(h.alertRule)}</div>
          </div>

          <div>
            <button type="button" class="ping-view-btn" id="btnViewPingImg">
              ดูภาพแผนที่ GIS &amp; ระบบ Ping กล้องแบบเต็มจอ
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
            <span>ตัวอย่างวิดีโอผลงาน (คลิกหรือกด Enter เพื่อเล่นทันที)</span>
          </h3>
          <div class="video-grid">
            ${data.videos.map((v, i) => `
              <div class="video-card" data-video-index="${i}">
                <div class="video-player-wrap">
                  <button type="button" class="video-poster-btn" data-embed-url="${escapeHTML(v.embedUrl)}" data-title="${escapeHTML(v.title)}" aria-label="เล่นวิดีโอ ${escapeHTML(v.title)}">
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
                  <a href="${escapeHTML(v.url)}" target="_blank" rel="noopener noreferrer" class="video-ext-link">เปิดบน YouTube <span class="ext-arrow" aria-hidden="true">↗</span></a>
                </div>
              </div>
            `).join('')}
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

    document.body.classList.add('dialog-open');
    dialog.scrollTop = 0;
    if (!dialog.open) {
      dialog.showModal();
    }

    if (dialogInner && !prefersReducedMotion()) {
      const anim = animate(dialogInner, { scale: [0.94, 1], opacity: [0, 1], y: [12, 0] }, { type: 'spring', stiffness: 380, damping: 26 });
      activeDialogAnimation = anim;
      anim.finished.then(() => {
        if (activeDialogAnimation === anim) activeDialogAnimation = null;
      }).catch(() => {});
    }
  }

  // Modal Slide Prev/Next & Lightbox Controls
  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));
  if (zoomBtn) zoomBtn.addEventListener('click', openLightbox);
  imgEl.addEventListener('click', openLightbox);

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
    const trigger = e.target.closest('[data-project-id]');
    if (trigger) {
      openProject(trigger.dataset.projectId, trigger);
    }
  });

  document.addEventListener('keydown', e => {
    // Keyboard navigation inside open dialog / lightbox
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
        openProject(trigger.dataset.projectId, trigger);
      }
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeTopLayer(dialog));
  }

  // Intercept native Esc / cancel: close lightbox first if open, else animate close modal
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    if (lightbox && !lightbox.hidden) {
      closeLightbox({ restoreFocus: true });
      return;
    }
    closeTopLayer(dialog);
  });

  // Backdrop click handler for browsers without closedby="any"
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

  // Guaranteed cleanup regardless of how dialog closed (X, Esc, backdrop, closedby="any")
  dialog.addEventListener('close', cleanupOnClose);
}

// ==========================================================================
// 6. Header Mobile Menu, Unified Scroll Spy & Floating Mac Island Dock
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

  // 6.1 Mobile Navigation Menu (aria-expanded, Esc, Outside Click)
  function setMobileMenu(open) {
    if (!navLinks || !navToggle) return;
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'ปิดเมนูนำทาง' : 'เปิดเมนูนำทาง');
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

  // 6.2 Scroll-to-Top Button
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      if (!prefersReducedMotion()) {
        animate(scrollTopBtn, { scale: [1, 0.86, 1.16, 1] }, { type: 'spring', stiffness: 500, damping: 16 });
      }
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  // 6.3 Mac Island Dock Magnification (Dynamic matchMedia on Resize)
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

  // 6.4 Unified Scroll Spy (getBoundingClientRect + Guaranteed Bottom-of-Page Detection)
  const navSectionIds = ['flagship', 'index', 'capabilities', 'story', 'contact'];
  const dockSectionIds = ['hero', 'flagship', 'index', 'capabilities', 'contact'];

  function resolveActiveId(sectionIds, { allowEmptyAtTop = false } = {}) {
    const scrollY = window.scrollY;
    const viewportBottom = scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    // Guaranteed bottom-of-page detection (activates #contact across all viewports)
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

    // Top Scroll Progress Bar
    if (progressBar) {
      const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollY / maxScroll) * 100)) : 0;
      progressBar.style.width = `${progress}%`;
    }

    // Floating Mac Island Dock Visibility + inert Toggle
    if (dockWrap) {
      const shouldShow = scrollY > 280;
      dockWrap.classList.toggle('visible', shouldShow);
      dockWrap.inert = !shouldShow;
    }

    // Top Nav Active Link (No false #flagship highlight at scrollY = 0)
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

    // Mac Island Dock Active Link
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
  updateScrollState();
}

// ==========================================================================
// 7. One-Click Copy to Clipboard (Double-Click Safe Static Labels + Timer Clear)
// ==========================================================================
const DEFAULT_COPY_HTML = `
  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
  <span>คัดลอก</span>
`;

const COPIED_HTML = `
  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
  <span>คัดลอกแล้ว!</span>
`;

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

  document.querySelectorAll('.copy-btn').forEach(btn => {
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

      btn.innerHTML = COPIED_HTML;
      btn.classList.add('copied');

      const timerId = setTimeout(() => {
        btn.innerHTML = DEFAULT_COPY_HTML;
        btn.classList.remove('copied');
        resetTimers.delete(btn);
      }, 2200);

      resetTimers.set(btn, timerId);
    });
  });
}

// ==========================================================================
// 8. Framer Motion Spring Magnetic Elements & Unified Mouse Spotlight
// ==========================================================================
function initFramerMagneticElements() {
  const magneticTargets = document.querySelectorAll('.btn-primary, .btn-secondary, .copy-btn, .filter-btn, .dialog-close, .brand');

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
  const spotlightCards = document.querySelectorAll('.flagship-item, .gallery-card, .cap-card, .contact-item, #heroWorkbench');
  spotlightCards.forEach(card => {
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
  syncProjectCounts();
  renderProjectGallery();
  initWorkbench();
  initGalleryFilter();
  initProjectDialog();
  initNavigationAndDock();
  initCopyButtons();
  initCardSpotlights();
  initGSAPAnimations();
  initFramerMagneticElements();
});
