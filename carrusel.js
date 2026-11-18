const carousel = document.querySelector('#proyectos');
const track = carousel.querySelector('.carousel-track');
const projects = [...track.querySelectorAll('.project')];
const scenes = [...document.querySelectorAll('.scene')];
const videos = scenes.map(scene => scene.querySelector('video'));
const posters = scenes.map(scene => scene.querySelector('img'));
const controls = carousel.querySelector('.carousel-controls');
const rotation = document.querySelector('#rotation');
const projectName = document.querySelector('#project-name');
const projectKind = document.querySelector('#project-kind');
const count = document.querySelector('#project-count');
const status = document.querySelector('#project-status');
const dialog = document.querySelector('#project-dialog');
const preview = document.querySelector('#dialog-preview');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

let current = 0;
let playing = !motion.matches;
let inView = false;
let hovered = false;
let timer;
let warmUp;
let gesture;
let suppressClickUntil = 0;

for (const video of videos) {
  video.addEventListener('playing', () => video.classList.add('is-ready'));
  video.addEventListener('error', () => video.classList.remove('is-ready'));
}

function updateBackground() {
  const animateScene = playing && !motion.matches && inView && !document.hidden && !dialog.open;
  for (const [index, video] of videos.entries()) {
    if (index === current && animateScene) {
      if (!video.hasAttribute('src')) video.src = video.dataset.src;
      video.play().catch(() => {});
    } else {
      video.pause();
      if (motion.matches) video.classList.remove('is-ready');
    }
  }
}

function schedule() {
  clearTimeout(timer);
  clearTimeout(warmUp);
  updateBackground();
  rotation.setAttribute('aria-label', playing ? 'Pausar carrusel' : 'Reproducir carrusel');
  rotation.firstElementChild.textContent = playing ? 'Ⅱ' : '▶';
  if (!playing || !inView || hovered || document.hidden || dialog.open || track.querySelector(':focus-visible')) return;
  warmUp = setTimeout(() => loadPoster((current + 1) % scenes.length), 900);
  timer = setTimeout(() => changeProject(1), 5000);
}

function loadPoster(index) {
  const poster = posters[index];
  if (!poster.hasAttribute('src') && poster.dataset.src) poster.src = poster.dataset.src;
}

function changeProject(step, manual = false) {
  current = (current + step + projects.length) % projects.length;
  loadPoster(current);
  for (const [index, project] of projects.entries()) {
    const offset = (index - current + projects.length) % projects.length;
    const next = ['center', 'right', 'left'][offset];
    project.classList.toggle('wrap', project.dataset.slot !== 'center' && next !== 'center');
    project.dataset.slot = next;
    project.querySelector('button').tabIndex = next === 'center' ? 0 : -1;
    scenes[index].classList.toggle('is-active', offset === 0);
    if (offset === 0 && videos[index].readyState > 0) videos[index].currentTime = 0;
  }
  const { name, kind } = projects[current].dataset;
  projectName.textContent = name;
  projectKind.textContent = kind;
  count.textContent = [current + 1, projects.length].map(value => String(value).padStart(2, '0')).join(' / ');
  if (manual) {
    status.textContent = name + ', proyecto ' + (current + 1) + ' de ' + projects.length;
  }
  schedule();
}

for (const arrow of controls.querySelectorAll('[data-step]')) {
  arrow.addEventListener('click', () => changeProject(Number(arrow.dataset.step), true));
}
rotation.addEventListener('click', () => {
  playing = !playing;
  schedule();
});
carousel.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || event.altKey || event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  const fromProject = track.contains(event.target);
  changeProject(event.key === 'ArrowRight' ? 1 : -1, true);
  if (fromProject) projects[current].querySelector('button').focus({ preventScroll: true });
});
track.addEventListener('focusin', schedule);
track.addEventListener('focusout', () => queueMicrotask(schedule));
track.addEventListener('pointerenter', event => {
  if (event.pointerType !== 'mouse') return;
  hovered = true;
  schedule();
});
track.addEventListener('pointerleave', () => {
  hovered = false;
  schedule();
});
track.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'touch' || !event.isPrimary) return;
  gesture = { x: event.clientX, y: event.clientY, id: event.pointerId };
  clearTimeout(timer);
  clearTimeout(warmUp);
});
track.addEventListener('pointerup', event => {
  if (gesture?.id !== event.pointerId) return;
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  gesture = undefined;
  if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy) * 1.35) {
    suppressClickUntil = performance.now() + 375;
    changeProject(dx < 0 ? 1 : -1, true);
  } else {
    schedule();
  }
});
track.addEventListener('pointercancel', () => {
  gesture = undefined;
  schedule();
});

for (const [index, project] of projects.entries()) {
  const button = project.querySelector('button');
  button.hidden = false;
  button.tabIndex = index === 0 ? 0 : -1;
  button.addEventListener('click', () => {
    if (performance.now() < suppressClickUntil) return;
    if (index !== current) {
      changeProject(project.dataset.slot === 'right' ? 1 : -1, true);
      projects[current].querySelector('button').focus({ preventScroll: true });
      return;
    }
    document.querySelector('#dialog-name').textContent = project.dataset.name;
    document.querySelector('#dialog-detail').textContent = project.dataset.detail;
    preview.className = [...project.classList].find(name => ['linea', 'ritmo', 'austral'].includes(name));
    preview.replaceChildren(project.querySelector('.project-art').cloneNode(true));
    dialog.showModal();
    schedule();
  });
}
dialog.addEventListener('close', schedule);
motion.addEventListener('change', ({ matches }) => {
  if (matches) playing = false;
  schedule();
});
document.addEventListener('visibilitychange', schedule);
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  schedule();
}, { threshold: .15 }).observe(document.querySelector('.opening'));
controls.hidden = false;

const menu = document.querySelector('.mobile-menu');
menu.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !menu.open) return;
  menu.open = false;
  menu.querySelector('summary').focus();
});
for (const link of menu.querySelectorAll('a')) {
  link.addEventListener('click', () => {
    menu.open = false;
    const section = document.querySelector(link.hash);
    section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
  });
}
