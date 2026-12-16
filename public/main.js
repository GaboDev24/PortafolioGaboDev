/* ══════════════════════════════════════════════════
   GABODEV PORTFOLIO v3.0.0 — MGS MASTER COLLECTION
   Screen Router, Audio, Animations & API Integration
══════════════════════════════════════════════════ */
'use strict';

const VALID_SCREENS = ['inicio', 'menu', 'proyectos', 'formacion', 'habilidades', 'servicios', 'cv', 'contacto'];

const SCREEN_META = {
  proyectos:   { title: 'Selección de Proyecto',  vlabel: 'INTRODUCTION', counter: '[ 001 ]' },
  formacion:   { title: 'Formación y Títulos',    vlabel: 'EDUCATION',    counter: '[ EDU ]' },
  habilidades: { title: 'Habilidades Técnicas',   vlabel: 'SKILLS',       counter: '[ SKL ]' },
  servicios:   { title: 'Servicios',              vlabel: 'SERVICES',     counter: '[ SRV ]' },
  cv:          { title: 'Curriculum Vitae',       vlabel: 'CURRICULUM',   counter: '[ PDF ]' },
  contacto:    { title: 'Contacto',               vlabel: 'CONTACT',      counter: '[ COM ]' },
};

const CAT_LABELS = {
  all: 'TODOS',
  programming: 'PROGRAMACIÓN',
  web: 'DESARROLLO WEB',
  design: 'DISEÑO',
  video: 'VIDEO',
};

const CAT_ICONS = {
  programming: 'fa-solid fa-terminal',
  web: 'fa-solid fa-globe',
  design: 'fa-solid fa-pen-nib',
  video: 'fa-solid fa-film',
};

/* ── STATE ── */
const state = {
  screen: 'inicio',
  menuIndex: 0,
  projects: [],
  filteredProjects: [],
  projectIndex: 0,
  projectCategory: 'all',
  projectsLoaded: false,
  projectsError: false,
  formacionTabIndex: 0,
  audioMuted: false,
  bgmStarted: false,
  modalOpen: false,
  modalMediaImages: [],
  modalMediaIndex: 0,
};

/* ── DOM REFS ── */
const stage            = document.getElementById('mgs-stage');
const wipeEl           = document.getElementById('mgs-wipe');
const portraitEl       = document.getElementById('stage-portrait');
const sinceYearEl      = document.getElementById('since-year');
const panelTitleEl     = document.getElementById('panel-title-text');
const verticalLabelEl  = document.getElementById('vertical-label');
const panelCounterEl   = document.getElementById('panel-counter');
const menuItems        = Array.from(document.querySelectorAll('.mgs-menu__item'));
const menuIndicator    = document.getElementById('menu-indicator');
const projectsListEl   = document.getElementById('projects-list');
const projectActiveBar = document.getElementById('project-active-bar');
const previewMediaEl   = document.getElementById('preview-pane-media');
const previewCatEl     = document.getElementById('preview-pane-cat');
const previewTitleEl   = document.getElementById('preview-pane-title');
const previewDescEl    = document.getElementById('preview-pane-desc');
const previewTagsEl    = document.getElementById('preview-pane-tags');
const btnOpenDetail    = document.getElementById('btn-open-detail');
const filterBtns       = Array.from(document.querySelectorAll('#project-filters .chip-btn'));
const formacionTabs    = Array.from(document.querySelectorAll('#formacion-tabs .subtab'));
const formacionPanels  = Array.from(document.querySelectorAll('#view-formacion .subtab-panel'));
const cvIframe         = document.getElementById('cv-iframe');
const sfxStart         = document.getElementById('sfx-start');
const sfxButton        = document.getElementById('sfx-button');
const sfxSelect        = document.getElementById('sfx-select');
const sfxBack          = document.getElementById('sfx-back');
const bgmMenu          = document.getElementById('bgm-menu');
const audioToggleBtn   = document.getElementById('audio-toggle');
const audioIcon        = document.getElementById('audio-icon');
const projectModal     = document.getElementById('project-modal');
const modalBackdrop    = document.getElementById('modal-backdrop');
const modalClose       = document.getElementById('modal-close');
const modalCat         = document.getElementById('modal-cat');
const modalTitle       = document.getElementById('modal-title');
const modalMedia       = document.getElementById('modal-media');
const modalDesc        = document.getElementById('modal-desc');
const modalTags        = document.getElementById('modal-tags');
const modalLinks       = document.getElementById('modal-links');

/* ══════════════════════════════════════════════════
   1. STAGE SCALING (1920x1080 en escritorio)
══════════════════════════════════════════════════ */
function scaleStage() {
  if (!stage) return;
  if (window.innerWidth < 768) {
    stage.style.transform = 'none';
    return;
  }
  const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  stage.style.transform = `scale(${scale})`;
}

window.addEventListener('resize', scaleStage);
scaleStage();

/* ══════════════════════════════════════════════════
   2. AUDIO SYSTEM (presionar-start.wav + musica.wav)
══════════════════════════════════════════════════ */
if (bgmMenu) {
  bgmMenu.volume = 0.35;
  bgmMenu.loop = true;
  bgmMenu.addEventListener('ended', () => {
    if (!state.audioMuted) {
      bgmMenu.currentTime = 0;
      bgmMenu.play().catch(() => {});
    }
  });
}
if (sfxStart) sfxStart.volume = 0.7;
if (sfxButton) sfxButton.volume = 0.65;
if (sfxSelect) sfxSelect.volume = 0.55;
if (sfxBack) sfxBack.volume = 0.65;

function playSfx(el) {
  if (state.audioMuted || !el) return;
  try {
    el.currentTime = 0;
    const p = el.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch { /* ignore autoplay restrictions */ }
}

function playStartSfx()  { playSfx(sfxStart); }
function playButtonSfx() { playSfx(sfxButton); }
function playSelectSfx() { playSfx(sfxSelect); }
function playBackSfx()   { playSfx(sfxBack); }
function updateAudioUI() {
  if (!audioIcon || !audioToggleBtn) return;
  if (state.audioMuted) {
    audioIcon.className = 'fa-solid fa-volume-xmark';
    audioToggleBtn.title = 'Audio: OFF';
    audioToggleBtn.setAttribute('aria-label', 'Activar audio');
  } else {
    audioIcon.className = 'fa-solid fa-volume-high';
    audioToggleBtn.title = 'Audio: ON';
    audioToggleBtn.setAttribute('aria-label', 'Silenciar audio');
  }
}

function startMenuMusic() {
  if (state.audioMuted || !bgmMenu) return;
  if (!bgmMenu.paused) {
    state.bgmStarted = true;
    return;
  }
  try {
    const p = bgmMenu.play();
    if (p && typeof p.then === 'function') {
      p.then(() => { state.bgmStarted = true; }).catch(() => {});
    } else {
      state.bgmStarted = true;
    }
  } catch { /* ignore */ }
}

if (audioToggleBtn) {
  audioToggleBtn.addEventListener('click', () => {
    state.audioMuted = !state.audioMuted;
    [bgmMenu, sfxStart, sfxButton, sfxSelect, sfxBack].forEach(el => {
      if (el) el.muted = state.audioMuted;
    });
    if (!state.audioMuted) {
      playButtonSfx();
      if (state.screen !== 'inicio') startMenuMusic();
    }
    updateAudioUI();
  });
}

/* ══════════════════════════════════════════════════
   3. WIPE TRANSITION & ROUTER
══════════════════════════════════════════════════ */
function triggerWipe() {
  if (!wipeEl) return;
  wipeEl.classList.remove('active');
  void wipeEl.offsetWidth;
  wipeEl.classList.add('active');
  setTimeout(() => wipeEl.classList.remove('active'), 460);
}

function getHashScreen() {
  const raw = (window.location.hash || '').replace('#', '').trim().toLowerCase();
  return VALID_SCREENS.includes(raw) ? raw : 'inicio';
}

function navigateTo(targetScreen, { pushHash = true, withWipe = true } = {}) {
  if (!VALID_SCREENS.includes(targetScreen)) targetScreen = 'inicio';
  const prevScreen = state.screen;
  state.screen = targetScreen;

  if (pushHash && window.location.hash !== `#${targetScreen}`) {
    window.location.hash = `#${targetScreen}`;
  }

  if (withWipe && prevScreen !== targetScreen) {
    triggerWipe();
  }

  document.body.dataset.screen = targetScreen;

  // Toggle active view inside right panel
  document.querySelectorAll('.panel-view').forEach(v => {
    v.classList.toggle('active', v.dataset.view === targetScreen);
  });

  if (targetScreen === 'menu') {
    if (sinceYearEl) {
      sinceYearEl.classList.remove('glitching');
      void sinceYearEl.offsetWidth;
      sinceYearEl.classList.add('glitching');
    }
    setMenuIndex(state.menuIndex);
    startMenuMusic();
  } else if (targetScreen !== 'inicio') {
    const meta = SCREEN_META[targetScreen];
    if (meta) {
      if (panelTitleEl) panelTitleEl.textContent = meta.title;
      if (verticalLabelEl) verticalLabelEl.textContent = meta.vlabel;
      if (panelCounterEl && targetScreen !== 'proyectos') {
        panelCounterEl.textContent = meta.counter;
      }
    }
    if (targetScreen === 'proyectos') {
      if (!state.projectsLoaded) loadProjects();
      else updateProjectSelectionUI();
    }
    if (targetScreen === 'habilidades') {
      const habView = document.getElementById('view-habilidades');
      if (habView) {
        habView.classList.remove('animate-bars');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => habView.classList.add('animate-bars'));
        });
      }
    }
    if (targetScreen === 'cv' && cvIframe && cvIframe.getAttribute('src') === 'about:blank') {
      cvIframe.setAttribute('src', '/cv#view=FitH');
    }
    if (targetScreen === 'contacto') {
      startTerminalTyping();
    }
  }
}

window.addEventListener('hashchange', () => {
  const next = getHashScreen();
  if (next !== state.screen) {
    navigateTo(next, { pushHash: false, withWipe: true });
  }
});

/* ══════════════════════════════════════════════════
   4. PANTALLA DE TÍTULO (#inicio)
══════════════════════════════════════════════════ */
function enterFromInicio() {
  if (state.screen !== 'inicio') return;
  playStartSfx();
  navigateTo('menu', { pushHash: true, withWipe: true });
  setTimeout(startMenuMusic, 180);
}

const inicioHitarea = document.getElementById('inicio-hitarea');
const inicioRedBar  = document.getElementById('inicio-red-bar');
if (inicioHitarea) inicioHitarea.addEventListener('click', enterFromInicio);
if (inicioRedBar) {
  inicioRedBar.addEventListener('click', enterFromInicio);
  inicioRedBar.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      enterFromInicio();
    }
  });
}

// Parallax sutil del retrato en #inicio y #menu
window.addEventListener('mousemove', e => {
  if (!portraitEl || window.innerWidth < 768) return;
  if (state.screen !== 'inicio' && state.screen !== 'menu') return;
  const dx = (e.clientX / window.innerWidth - 0.5) * -14;
  const dy = (e.clientY / window.innerHeight - 0.5) * -8;
  portraitEl.style.setProperty('--px', `${dx.toFixed(1)}px`);
  portraitEl.style.setProperty('--py', `${dy.toFixed(1)}px`);
});

/* ══════════════════════════════════════════════════
   5. MENÚ PRINCIPAL (#menu)
══════════════════════════════════════════════════ */
function setMenuIndex(idx) {
  const total = menuItems.length;
  state.menuIndex = ((idx % total) + total) % total;

  menuItems.forEach((item, i) => {
    const active = i === state.menuIndex;
    item.classList.toggle('active', active);
    item.setAttribute('tabindex', active ? '0' : '-1');
  });

  if (menuIndicator) {
    menuIndicator.style.transform = `translateY(${state.menuIndex * 69}px)`;
  }
}

menuItems.forEach((item, idx) => {
  item.addEventListener('mouseenter', () => setMenuIndex(idx));
  item.addEventListener('click', () => {
    playButtonSfx();
    setMenuIndex(idx);
    const target = item.dataset.target;
    if (target) navigateTo(target);
  });
});

const backBtn = document.getElementById('btn-back-menu');
if (backBtn) {
  backBtn.addEventListener('click', () => {
    playBackSfx();
    navigateTo('menu');
  });
}

/* ══════════════════════════════════════════════════
   6. SELECCIÓN DE PROYECTO (#proyectos)
══════════════════════════════════════════════════ */
function escHtml(str) {
  return String(str || '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

async function loadProjects() {
  state.projectsError = false;
  if (projectsListEl) {
    projectsListEl.innerHTML = `
      <div class="state-box mono">
        <i class="fa-solid fa-spinner fa-spin"></i>
        <span>CARGANDO REGISTROS DE PROYECTOS...</span>
      </div>`;
  }
  try {
    const res = await fetch('/api/projects');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.projects = Array.isArray(data)
      ? data
      : (Array.isArray(data?.projects) ? data.projects : []);
    state.projectsLoaded = true;
    applyProjectFilter(state.projectCategory);
  } catch (err) {
    console.error('Error cargando proyectos:', err);
    state.projectsError = true;
    state.filteredProjects = [];
    renderProjectsList();
  }
}

function applyProjectFilter(cat) {
  state.projectCategory = cat;
  filterBtns.forEach(btn => {
    const active = btn.dataset.filter === cat;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  state.filteredProjects = cat === 'all'
    ? state.projects
    : state.projects.filter(p => p.category === cat);
  state.projectIndex = 0;
  renderProjectsList();
}

function renderProjectsList() {
  if (!projectsListEl) return;

  if (state.projectsError) {
    projectsListEl.innerHTML = `
      <div class="state-box mono">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <span>SIN SEÑAL // NO SE PUDIERON CARGAR LOS PROYECTOS</span>
        <button class="mgs-btn mgs-btn--red" id="btn-retry-projects" type="button">REINTENTAR</button>
      </div>`;
    const retry = document.getElementById('btn-retry-projects');
    if (retry) retry.addEventListener('click', loadProjects);
    updateProjectPreview(null);
    return;
  }

  if (state.filteredProjects.length === 0) {
    projectsListEl.innerHTML = `
      <div class="state-box mono">
        <i class="fa-solid fa-folder-open"></i>
        <span>SIN ARCHIVOS EN ESTA CATEGORÍA</span>
      </div>`;
    if (projectActiveBar) projectActiveBar.style.opacity = '0';
    if (panelCounterEl) panelCounterEl.textContent = '[ 000 ]';
    updateProjectPreview(null);
    return;
  }

  projectsListEl.innerHTML = state.filteredProjects.map((p, idx) => {
    const thumb = p.imageUrl || (Array.isArray(p.images) && p.images[0]) || '';
    const bgStyle = thumb ? `style="background-image:url('${escHtml(thumb)}')"` : '';
    const catName = CAT_LABELS[p.category] || p.category || 'PROYECTO';
    return `
      <div class="project-row ${idx === state.projectIndex ? 'active' : ''}" role="option" aria-selected="${idx === state.projectIndex}" tabindex="${idx === state.projectIndex ? '0' : '-1'}" data-index="${idx}">
        <div class="project-row__bg" ${bgStyle}></div>
        <div class="project-row__shade"></div>
        <span class="project-row__cat">${escHtml(catName)}</span>
        <h3 class="project-row__title">${escHtml(p.title)}</h3>
      </div>`;
  }).join('');

  const rows = projectsListEl.querySelectorAll('.project-row');
  rows.forEach((row, idx) => {
    row.addEventListener('mouseenter', () => setProjectIndex(idx));
    row.addEventListener('click', () => {
      playButtonSfx();
      if (window.innerWidth < 768 || state.projectIndex === idx) {
        setProjectIndex(idx);
        openProjectModal(state.filteredProjects[idx]);
      } else {
        setProjectIndex(idx);
      }
    });
  });

  updateProjectSelectionUI();
}

function setProjectIndex(idx) {
  const total = state.filteredProjects.length;
  if (!total) return;
  state.projectIndex = ((idx % total) + total) % total;
  updateProjectSelectionUI();
}

function updateProjectSelectionUI() {
  const list = state.filteredProjects;
  const rows = projectsListEl ? Array.from(projectsListEl.querySelectorAll('.project-row')) : [];
  if (!rows.length) {
    if (projectActiveBar) projectActiveBar.style.opacity = '0';
    return;
  }

  rows.forEach((r, i) => {
    const active = i === state.projectIndex;
    r.classList.toggle('active', active);
    r.setAttribute('aria-selected', String(active));
    r.setAttribute('tabindex', active ? '0' : '-1');
  });

  const activeRow = rows[state.projectIndex];
  if (activeRow && projectsListEl) {
    // Scroll smoothly if needed
    activeRow.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (projectActiveBar) {
      const offsetTop = activeRow.offsetTop - projectsListEl.scrollTop;
      projectActiveBar.style.opacity = '1';
      projectActiveBar.style.height = `${activeRow.offsetHeight}px`;
      projectActiveBar.style.transform = `translateY(${offsetTop}px)`;
    }
  }

  if (panelCounterEl && state.screen === 'proyectos') {
    panelCounterEl.textContent = `[ ${String(state.projectIndex + 1).padStart(3, '0')} ]`;
  }

  updateProjectPreview(list[state.projectIndex] || null);
}

if (projectsListEl) {
  projectsListEl.addEventListener('scroll', () => {
    if (!projectActiveBar) return;
    const activeRow = projectsListEl.querySelector('.project-row.active');
    if (activeRow) {
      const offsetTop = activeRow.offsetTop - projectsListEl.scrollTop;
      projectActiveBar.style.transform = `translateY(${offsetTop}px)`;
    }
  });
}

function updateProjectPreview(project) {
  if (!previewMediaEl) return;
  if (!project) {
    previewMediaEl.innerHTML = `
      <div class="preview-pane__placeholder">
        <i class="fa-solid fa-radar"></i>
        <span>SELECCIONA UN PROYECTO</span>
      </div>`;
    if (previewCatEl) previewCatEl.textContent = '';
    if (previewTitleEl) previewTitleEl.textContent = '';
    if (previewDescEl) previewDescEl.textContent = '';
    if (previewTagsEl) previewTagsEl.innerHTML = '';
    if (btnOpenDetail) btnOpenDetail.style.display = 'none';
    return;
  }

  const img = project.imageUrl || (Array.isArray(project.images) && project.images[0]) || '';
  if (img) {
    previewMediaEl.innerHTML = `<img class="preview-pane__img" src="${escHtml(img)}" alt="${escHtml(project.title)}" />`;
  } else {
    const icon = CAT_ICONS[project.category] || 'fa-solid fa-folder-open';
    previewMediaEl.innerHTML = `
      <div class="preview-pane__placeholder">
        <i class="${icon}"></i>
        <span>${escHtml(project.title)}</span>
      </div>`;
  }

  if (previewCatEl) previewCatEl.textContent = CAT_LABELS[project.category] || project.category || '';
  if (previewTitleEl) previewTitleEl.textContent = project.title || '';
  if (previewDescEl) previewDescEl.textContent = project.description || '';
  if (previewTagsEl) {
    const tags = Array.isArray(project.tags) ? project.tags.slice(0, 6) : [];
    previewTagsEl.innerHTML = tags.map(t => `<span class="preview-tag">${escHtml(t)}</span>`).join('');
  }
  if (btnOpenDetail) btnOpenDetail.style.display = 'inline-flex';
}

if (btnOpenDetail) {
  btnOpenDetail.addEventListener('click', () => {
    const current = state.filteredProjects[state.projectIndex];
    if (current) {
      playButtonSfx();
      openProjectModal(current);
    }
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    playButtonSfx();
    applyProjectFilter(btn.dataset.filter);
  });
});

/* ── MODAL DE DETALLE DE PROYECTO ── */
function getYouTubeEmbed(url) {
  if (!url) return '';
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{6,})/);
  return m ? `https://www.youtube.com/embed/${m[1]}?rel=0` : '';
}

function renderModalMedia() {
  const imgs = state.modalMediaImages;
  if (!imgs.length || !modalMedia) return;
  const idx = state.modalMediaIndex;
  const navHtml = imgs.length > 1 ? `
    <button class="modal-nav-btn modal-nav-btn--prev" id="modal-prev" type="button" aria-label="Anterior"><i class="fa-solid fa-chevron-left"></i></button>
    <button class="modal-nav-btn modal-nav-btn--next" id="modal-next" type="button" aria-label="Siguiente"><i class="fa-solid fa-chevron-right"></i></button>
    <span class="modal-counter">${idx + 1} / ${imgs.length}</span>` : '';
  modalMedia.innerHTML = `<img src="${escHtml(imgs[idx])}" alt="Imagen del proyecto" />${navHtml}`;
  const prev = document.getElementById('modal-prev');
  const next = document.getElementById('modal-next');
  if (prev) prev.addEventListener('click', () => {
    state.modalMediaIndex = (state.modalMediaIndex - 1 + imgs.length) % imgs.length;
    renderModalMedia();
  });
  if (next) next.addEventListener('click', () => {
    state.modalMediaIndex = (state.modalMediaIndex + 1) % imgs.length;
    renderModalMedia();
  });
}

function openProjectModal(project) {
  if (!project || !projectModal) return;
  state.modalOpen = true;
  projectModal.hidden = false;

  if (modalCat) modalCat.textContent = CAT_LABELS[project.category] || project.category || '';
  if (modalTitle) modalTitle.textContent = project.title || '';
  if (modalDesc) modalDesc.textContent = project.description || '';

  if (modalTags) {
    const tags = Array.isArray(project.tags) ? project.tags : [];
    modalTags.innerHTML = tags.map(t => `<span class="modal-tag">${escHtml(t)}</span>`).join('');
  }

  if (modalLinks) {
    const links = [];
    if (project.link) {
      links.push(`<a href="${escHtml(project.link)}" target="_blank" rel="noopener" class="modal-link-btn modal-link-btn--red"><i class="fa-solid fa-up-right-from-square"></i><span>Ver Demo</span></a>`);
    }
    if (project.githubUrl) {
      links.push(`<a href="${escHtml(project.githubUrl)}" target="_blank" rel="noopener" class="modal-link-btn"><i class="fa-brands fa-github"></i><span>Repositorio</span></a>`);
    }
    modalLinks.innerHTML = links.join('');
  }

  const yt = getYouTubeEmbed(project.videoUrl);
  const imgs = Array.isArray(project.images) && project.images.length
    ? project.images
    : (project.imageUrl ? [project.imageUrl] : []);
  state.modalMediaImages = imgs;
  state.modalMediaIndex = 0;

  if (yt) {
    modalMedia.innerHTML = `<iframe src="${escHtml(yt)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  } else if (project.videoUrl) {
    modalMedia.innerHTML = `<video src="${escHtml(project.videoUrl)}" controls autoplay muted loop></video>`;
  } else if (imgs.length) {
    renderModalMedia();
  } else {
    modalMedia.innerHTML = `<div class="preview-pane__placeholder"><i class="${CAT_ICONS[project.category] || 'fa-solid fa-image'}"></i><span>SIN VISTA PREVIA</span></div>`;
  }
}

function closeProjectModal() {
  if (!projectModal) return;
  state.modalOpen = false;
  projectModal.hidden = true;
  if (modalMedia) modalMedia.innerHTML = '';
}

if (modalClose) modalClose.addEventListener('click', () => { playBackSfx(); closeProjectModal(); });
if (modalBackdrop) modalBackdrop.addEventListener('click', () => { playBackSfx(); closeProjectModal(); });

/* ══════════════════════════════════════════════════
   7. FORMACIÓN Y TÍTULOS (PESTAÑAS ← / →)
══════════════════════════════════════════════════ */
function setFormacionTab(idx) {
  const total = formacionTabs.length;
  if (!total) return;
  state.formacionTabIndex = ((idx % total) + total) % total;
  const targetTab = formacionTabs[state.formacionTabIndex].dataset.tab;
  formacionTabs.forEach((t, i) => {
    const active = i === state.formacionTabIndex;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
  formacionPanels.forEach(p => {
    p.classList.toggle('active', p.dataset.panel === targetTab);
  });
}

formacionTabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => {
    playButtonSfx();
    setFormacionTab(idx);
  });
});

/* ══════════════════════════════════════════════════
   8. CONTACTO (TERMINAL TYPING + FORM)
══════════════════════════════════════════════════ */
const terminalLines = [
  'ESPERANDO TRANSMISIÓN...',
  'PYTHON // JAVASCRIPT // TYPESCRIPT',
  'CANAL SEGURO ACTIVO // GABODEV',
];
let terminalStarted = false;

function startTerminalTyping() {
  if (terminalStarted) return;
  const el = document.getElementById('terminal-typing');
  if (!el) return;
  terminalStarted = true;

  let lineIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tick() {
    const current = terminalLines[lineIdx];
    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 45);
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        lineIdx = (lineIdx + 1) % terminalLines.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 24);
    }
  }
  tick();
}

const contactForm = document.getElementById('contact-form');
const formStatus  = document.getElementById('form-status');
const btnSend     = document.getElementById('btn-send');

if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    btnSend.disabled = true;
    btnSend.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Enviando...</span>';
    formStatus.textContent = '';

    await new Promise(r => setTimeout(r, 900));

    formStatus.textContent = '> MENSAJE ENVIADO EXITOSAMENTE. TE RESPONDERÉ A LA BREVEDAD.';
    contactForm.reset();
    btnSend.disabled = false;
    btnSend.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span>Enviar Mensaje</span>';
  });
}

/* ══════════════════════════════════════════════════
   9. NAVEGACIÓN GLOBAL POR TECLADO Y RUEDA
══════════════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  const tag = document.activeElement ? document.activeElement.tagName : '';
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

  if (state.modalOpen) {
    if (e.key === 'Escape') {
      e.preventDefault();
      playBackSfx();
      closeProjectModal();
    } else if (e.key === 'ArrowLeft' && state.modalMediaImages.length > 1) {
      playSelectSfx();
      state.modalMediaIndex = (state.modalMediaIndex - 1 + state.modalMediaImages.length) % state.modalMediaImages.length;
      renderModalMedia();
    } else if (e.key === 'ArrowRight' && state.modalMediaImages.length > 1) {
      playSelectSfx();
      state.modalMediaIndex = (state.modalMediaIndex + 1) % state.modalMediaImages.length;
      renderModalMedia();
    }
    return;
  }

  if (state.screen === 'inicio') {
    const ignored = ['Tab', 'Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Escape'];
    if (!ignored.includes(e.key) && !e.key.startsWith('F')) {
      e.preventDefault();
      enterFromInicio();
    }
    return;
  }

  if (typing) return;

  if (state.screen === 'menu') {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      playSelectSfx();
      setMenuIndex(state.menuIndex - 1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      playSelectSfx();
      setMenuIndex(state.menuIndex + 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      playButtonSfx();
      const target = menuItems[state.menuIndex]?.dataset.target;
      if (target) navigateTo(target);
    } else if (e.key === 'Escape' || e.key === 'Backspace') {
      e.preventDefault();
      playBackSfx();
      navigateTo('inicio');
    }
    return;
  }

  // Submenús
  if (e.key === 'Escape' || e.key === 'Backspace') {
    e.preventDefault();
    playBackSfx();
    navigateTo('menu');
    return;
  }

  if (state.screen === 'proyectos') {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      playSelectSfx();
      setProjectIndex(state.projectIndex - 1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      playSelectSfx();
      setProjectIndex(state.projectIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      playSelectSfx();
      const cats = filterBtns.map(b => b.dataset.filter);
      const cur = cats.indexOf(state.projectCategory);
      const next = e.key === 'ArrowRight'
        ? (cur + 1) % cats.length
        : (cur - 1 + cats.length) % cats.length;
      applyProjectFilter(cats[next]);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const current = state.filteredProjects[state.projectIndex];
      if (current) {
        playButtonSfx();
        openProjectModal(current);
      }
    }
  } else if (state.screen === 'formacion') {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      playSelectSfx();
      setFormacionTab(state.formacionTabIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      playSelectSfx();
      setFormacionTab(state.formacionTabIndex + 1);
    } else if (e.key === 'Enter') {
      playButtonSfx();
    }
  } else if (e.key === 'Enter') {
    playButtonSfx();
  }
});

// Rueda del mouse para mover selección en #menu
let wheelLock = false;
window.addEventListener('wheel', e => {
  if (wheelLock || state.modalOpen || window.innerWidth < 768) return;
  if (state.screen === 'menu') {
    wheelLock = true;
    setMenuIndex(state.menuIndex + (e.deltaY > 0 ? 1 : -1));
    setTimeout(() => { wheelLock = false; }, 140);
  }
}, { passive: true });

/* ══════════════════════════════════════════════════
   10. HABILIDADES (10 CUADROS POR NIVEL) & INIT
══════════════════════════════════════════════════ */
function initSkillPips() {
  document.querySelectorAll('#view-habilidades .skill-row').forEach(row => {
    const level = Math.max(0, Math.min(10, parseInt(row.dataset.level || '0', 10)));
    const pipsEl = row.querySelector('.skill-pips');
    if (!pipsEl) return;
    pipsEl.innerHTML = Array.from({ length: 10 }, (_, i) => {
      const cls = i < level ? 'skill-pip filled' : 'skill-pip';
      return `<span class="${cls}" style="--i:${i}"></span>`;
    }).join('');
  });
}

(function init() {
  initSkillPips();
  const initial = getHashScreen();
  navigateTo(initial, { pushHash: false, withWipe: false });
})();
