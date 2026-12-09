(() => {
  const services = document.querySelector('.services-interactive');
  if (!services) return;
  const tabs = [...services.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const rotation = services.querySelector('.service-rotation');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 4500;
  let selectedIndex = 0;
  let autoplay = !reducedMotion.matches;
  let inView = false;
  let timeout;
  let progress;

  function scheduleRotation() {
    clearTimeout(timeout);
    progress?.cancel();
    const label = autoplay ? 'Pausar' : 'Reproducir';
    rotation.setAttribute('aria-label', label + ' rotación de servicios');
    rotation.lastElementChild.textContent = label;
    rotation.firstElementChild.textContent = autoplay ? 'Ⅱ' : '▶';
    if (!autoplay || !inView || document.hidden) return;
    if (!reducedMotion.matches) {
      progress = tabs[selectedIndex].querySelector('.service-progress').animate(
        [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
        { duration, easing: 'linear', fill: 'forwards' }
      );
    }
    timeout = setTimeout(() => activateTab((selectedIndex + 1) % tabs.length), duration);
  }

  function pauseRotation() {
    if (!autoplay) return;
    autoplay = false;
    scheduleRotation();
  }

  function activateTab(active, manual = false) {
    selectedIndex = active;
    if (manual) autoplay = false;
    for (const [index, tab] of tabs.entries()) {
      const selected = index === active;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[index].hidden = !selected;
    }
    scheduleRotation();
  }

  for (const [index, tab] of tabs.entries()) {
    const indicator = document.createElement('span');
    indicator.className = 'service-progress';
    indicator.setAttribute('aria-hidden', 'true');
    tab.append(indicator);
    tab.addEventListener('click', () => activateTab(index, true));
    tab.addEventListener('keydown', event => {
      let target;
      switch (event.key) {
        case 'ArrowDown': target = (index + 1) % tabs.length; break;
        case 'ArrowUp': target = (index - 1 + tabs.length) % tabs.length; break;
        case 'Home': target = 0; break;
        case 'End': target = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      activateTab(target, true);
      tabs[target].focus();
    });
  }
  rotation.addEventListener('click', () => {
    autoplay = !autoplay;
    scheduleRotation();
  });
  services.addEventListener('focusin', event => {
    if (event.target !== rotation) pauseRotation();
  });
  document.addEventListener('visibilitychange', scheduleRotation);
  reducedMotion.addEventListener('change', ({ matches }) => {
    if (matches) pauseRotation();
    else scheduleRotation();
  });
  const serviceObserver = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting && entry.intersectionRatio >= .2;
    scheduleRotation();
  }, { threshold: .2 });

  for (const preview of document.querySelectorAll('[data-preview]')) {
    const source = document.querySelector('.project.' + preview.dataset.preview + ' .project-art');
    preview.append(source.cloneNode(true));
  }

  const comparison = document.querySelector('.comparison');
  const slider = document.querySelector('.comparison-control input');
  function updateSplit() {
    const before = slider.valueAsNumber;
    comparison.style.setProperty('--split', before + '%');
    slider.setAttribute('aria-valuetext', before + ' % antes, ' + (100 - before) + ' % después');
  }
  function dragSplit(event) {
    const { left, width } = comparison.getBoundingClientRect();
    slider.valueAsNumber = Math.max(0, Math.min(100, Math.round((event.clientX - left) / width * 100)));
    updateSplit();
  }
  slider.addEventListener('input', () => {
    pauseRotation();
    updateSplit();
  });
  comparison.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    pauseRotation();
    comparison.setPointerCapture(event.pointerId);
    if (event.pointerType !== 'touch') dragSplit(event);
  });
  comparison.addEventListener('pointermove', event => {
    if (comparison.hasPointerCapture(event.pointerId)) dragSplit(event);
  });
  comparison.addEventListener('pointerup', event => {
    if (comparison.hasPointerCapture(event.pointerId)) dragSplit(event);
  });

  const processObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      processObserver.unobserve(entry.target);
    }
  }, { threshold: .35 });
  const processSteps = document.querySelector('.process-steps');
  processSteps.classList.add('process-motion');
  for (const step of processSteps.children) processObserver.observe(step);

  document.querySelector('#service-fallback').hidden = true;
  services.hidden = false;
  scheduleRotation();
  serviceObserver.observe(services);

  const mobileMenu = document.querySelector('.mobile-menu');
  if (mobileMenu) {
    for (const link of mobileMenu.querySelectorAll('a')) {
      link.addEventListener('click', () => {
        mobileMenu.removeAttribute('open');
      });
    }
  }
})();
