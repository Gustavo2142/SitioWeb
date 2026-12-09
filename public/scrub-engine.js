/* ============================================================================
   scroll-world — portable scroll-scrubbed camera-flight engine (hybrid-ready)
   ========================================================================== */

function mountScrollWorld(container, config) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const smallMQ = window.matchMedia('(max-width: 860px)');
  const isMobile = () => coarse || smallMQ.matches;
  const CONTAINED = Boolean(config.contained);
  const SECTIONS = config.sections || [];
  const CONNECTORS = config.connectors || [];
  const CONNECTORS_M = config.connectorsMobile || [];
  const DIVE_W = config.diveScroll || 1.3;
  const CONN_W = config.connScroll || 0.9;
  const CROSSFADE = (config.crossfade != null) ? config.crossfade : 0.12;
  const N = SECTIONS.length;
  if (!N) return;

  injectCSS();
  container.classList.add('sw-root');
  if (CONTAINED) container.classList.add('sw-contained');

  const SEGMENTS = [];
  SECTIONS.forEach((s, i) => {
    const dive = {
      kind: 'dive', si: i, clip: s.clip, clipM: s.clipMobile,
      still: s.still, stillM: s.stillMobile,
      accent: s.accent, w: s.scroll || DIVE_W, mobileWidth: s.scrollMobile, linger: s.linger || 0
    };
    SEGMENTS.push(dive);
    s._seg = dive;
    if (i < N - 1 && CONNECTORS[i]) {
      SEGMENTS.push({
        kind: 'conn', si: i, clip: CONNECTORS[i], clipM: CONNECTORS_M[i],
        still: SECTIONS[i + 1].still, stillM: SECTIONS[i + 1].stillMobile,
        accent: SECTIONS[i + 1].accent, w: CONN_W
      });
    }
  });
  const NSEG = SEGMENTS.length;

  const sky = el('div', 'sw-sky');
  if (config.atmosphere !== false) {
    sky.appendChild(el('div', 'sw-sky__grad'));
    sky.appendChild(el('div', 'sw-sky__glow'));
  }
  const particles = el('div', 'sw-particles');
  sky.appendChild(particles);

  const scrollbar = el('div', 'sw-scrollbar');
  const scrollbarFill = el('span');
  scrollbar.appendChild(scrollbarFill);

  const topbar = el('div', 'sw-topbar');
  if (config.topbar !== false) {
    if (config.brand) {
      const brand = el('a', 'sw-brand');
      brand.href = config.brand.href || '#';
      brand.appendChild(el('span', 'sw-brand__mark'));
      const nm = el('span', 'sw-brand__name');
      nm.textContent = config.brand.name || '';
      brand.appendChild(nm);
      topbar.appendChild(brand);
    }
    const nav = el('nav', 'sw-nav');
    if (config.nav !== false) topbar.appendChild(nav);
    if (config.cta && config.cta.label) {
      const c = el('a', 'sw-topcta');
      c.href = config.cta.href || '#';
      c.textContent = config.cta.label;
      topbar.appendChild(c);
    }
  }

  const stage = el('div', 'sw-stage');
  const copylayer = el('div', 'sw-copylayer');
  const route = el('div', 'sw-route');
  const hint = el('div', 'sw-hint');
  const hintText = el('span');
  hintText.textContent = config.hint || 'scroll';
  hint.appendChild(hintText);
  hint.appendChild(el('i'));
  const track = el('div', 'sw-track');

  if (CONTAINED) {
    const sticky = el('div', 'sw-sticky');
    [sky, scrollbar, stage, copylayer, route, hint].forEach(n => sticky.appendChild(n));
    container.appendChild(sticky);
    container.appendChild(track);
  } else {
    const nodes = [sky, scrollbar, stage, copylayer, route, hint, track];
    if (config.topbar !== false) nodes.splice(2, 0, topbar);
    nodes.forEach(n => container.appendChild(n));
  }

  SEGMENTS.forEach((s, idx) => {
    const scene = el('div', 'sw-scene');
    scene.style.setProperty('--sw-accent', s.accent || '');
    const img = el('img', 'sw-scene__still');
    img.alt = '';
    img.decoding = 'async';
    img.loading = idx === 0 ? 'eager' : 'lazy';
    if (idx === 0) img.fetchPriority = 'high';
    const poster = (isMobile() && s.stillM) ? s.stillM : s.still;
    if (poster) img.src = poster;
    scene.appendChild(img);
    stage.appendChild(scene);
    s.el = scene; s.img = img; s.video = null; s.hasClip = false;
    s.loading = false; s.ready = false; s.cur = 0; s.target = 0; s.visible = false;
  });

  const copies = [], dots = [];
  const navEl = topbar.querySelector('.sw-nav');

  SECTIONS.forEach((s, i) => {
    const c = el('article', 'sw-copy' + (s.mockup ? ' sw-copy--split' : ''));
    if (s.id) c.id = 'sw-sec-' + s.id;
    c.style.setProperty('--sw-accent', s.accent || '');

    const tag = 'h2';
    let textHTML =
      `<div class="sw-copy__text">` +
      `<span class="sw-copy__num">${pad(i + 1)} / ${pad(N)}</span>` +
      (s.eyebrow ? `<span class="sw-copy__eyebrow">${esc(s.eyebrow)}</span>` : '') +
      (s.title ? `<${tag} class="sw-copy__title">${esc(s.title)}</${tag}>` : '') +
      (s.body ? `<p class="sw-copy__body">${esc(s.body)}</p>` : '') +
      (s.tags && s.tags.length ? `<ul class="sw-copy__tags">${s.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '') +
      (s.cta ? `<div class="sw-copy__cta">${ctaBtns(s.cta)}</div>` : '') +
      `</div>`;

    if (s.mockup) {
      textHTML +=
        `<figure class="sw-mockup">` +
        `<div class="sw-mockup__bar"><i></i><i></i><i></i><span>${esc(s.mockup.badge || 'Proyecto conceptual')}</span></div>` +
        `<img src="${esc(s.mockup.img)}" alt="${esc(s.mockup.alt || s.title || '')}" loading="lazy">` +
        `<figcaption><strong>${esc(s.mockup.title || '')}</strong><span>${esc(s.mockup.meta || '')}</span></figcaption>` +
        `</figure>`;
    }

    c.innerHTML = textHTML;
    c.querySelectorAll('[data-sw-jump]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        const idx = Number(btn.getAttribute('data-sw-jump'));
        if (!Number.isNaN(idx) && SECTIONS[idx]) jumpTo(idx);
      });
    });

    copylayer.appendChild(c);
    copies.push(c);

    const dot = el('button', 'sw-route__dot');
    dot.type = 'button';
    dot.style.setProperty('--sw-accent', s.accent || '');
    dot.setAttribute('aria-label', s.label || 'Sección');
    dot.innerHTML = `<span class="sw-route__label" aria-hidden="true">${esc(s.label || '')}</span><i></i>`;
    dot.addEventListener('click', () => jumpTo(i));
    route.appendChild(dot);
    dots.push(dot);

    if (navEl) {
      const b = el('button', 'sw-nav__item');
      b.type = 'button';
      b.textContent = s.label || '';
      b.addEventListener('click', () => jumpTo(i));
      navEl.appendChild(b);
    }
  });

  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const lingerEase = (x, L) => { L = clamp(L); const c = x - 0.5; return (1 - L) * x + L * (4 * c * c * c + 0.5); };
  let vh = window.innerHeight, stageX = 0, totalW = 0, activeIndex = -1, ticking = false;
  let laidOutW = window.innerWidth, containerTop = 0;

  function updateContainerTop() {
    if (!CONTAINED) { containerTop = 0; return; }
    const r = container.getBoundingClientRect();
    containerTop = r.top + (window.scrollY || window.pageYOffset);
  }

  function layout() {
    vh = window.innerHeight;
    laidOutW = window.innerWidth;
    stageX = window.innerWidth > 860 ? 4 : 0;
    let off = 0;
    const compact = smallMQ.matches;
    for (const segment of SEGMENTS) {
      segment.start = off * vh;
      off += compact ? (segment.mobileWidth ?? segment.w) : segment.w;
      segment.end = off * vh;
    }
    totalW = off;
    track.style.height = (CONTAINED ? totalW * vh : totalW * vh + vh) + 'px';
    updateContainerTop();
    read();
  }

  function jumpTo(i) {
    updateContainerTop();
    const seg = SECTIONS[i]._seg;
    window.scrollTo({
      top: containerTop + seg.start + (seg.end - seg.start) * 0.5,
      behavior: reduce ? 'auto' : 'smooth'
    });
  }

  function loadClip(s) {
    if (config.disableClips || reduce || s.loading || !s.clip) return;
    s.loading = true;
    const url = (isMobile() && s.clipM) ? s.clipM : s.clip;
    fetch(url).then(r => r.ok ? r.blob() : Promise.reject(new Error('404')))
      .then(blob => {
        const v = document.createElement('video');
        v.className = 'sw-scene__video';
        v.muted = true; v.playsInline = true; v.preload = 'auto';
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        v.src = URL.createObjectURL(blob);
        v.addEventListener('loadedmetadata', () => { s.ready = true; read(); });
        v.addEventListener('seeked', () => { s.el.classList.add('has-clip'); }, { once: true });
        v.addEventListener('loadeddata', () => { try { v.pause(); } catch (e) {} if (userReady) primeVideo(v); });
        s.el.appendChild(v); s.video = v; s.hasClip = true;
      }).catch(() => { s.loading = false; });
  }

  function read() {
    const rawY = window.scrollY || window.pageYOffset;
    const y = CONTAINED ? clamp(rawY - containerTop, 0, totalW * vh) : rawY;
    const fade = CROSSFADE * vh;
    let ci = 0;
    for (let i = 0; i < NSEG; i++) if (y >= SEGMENTS[i].start) ci = i;

    for (let i = 0; i < NSEG; i++) {
      const s = SEGMENTS[i];
      if (y > s.start - 1.6 * vh && y < s.end + 1.6 * vh) loadClip(s);
      const local = clamp((y - s.start) / (s.end - s.start), 0, 1);
      s.target = s.linger ? lingerEase(local, s.linger) : local;
      let outside = 0;
      if (y < s.start) outside = s.start - y; else if (y > s.end) outside = y - s.end;
      const op = smooth(1 - outside / fade);
      s.el.style.opacity = op;
      s.visible = op > 0.001;
      s.el.style.zIndex = (i === ci) ? '120' : String(100 + Math.round(op * 10));
      if (!s.hasClip || !s.ready) {
        const sc = reduce ? 1 : 1.03 + local * 0.14;
        s.img.style.transform = `translateX(${stageX - 2}vw) scale(${sc.toFixed(3)})`;
      }
    }

    for (let i = 0; i < N; i++) {
      const seg = SECTIONS[i]._seg;
      const pr = clamp((y - seg.start) / (seg.end - seg.start), 0, 1);
      const before = y < seg.start, after = y > seg.end;
      let cop;
      if (i === 0) cop = after ? 0 : smooth(1 - pr / 0.62);
      else if (i === N - 1 && !CONTAINED) cop = before ? 0 : smooth(pr / 0.4);
      else cop = (before || after) ? 0 : smooth(1 - Math.abs(pr - 0.5) / 0.5);
      const c = copies[i];
      c.style.opacity = cop;
      c.style.transform = reduce ? 'none' : `translateY(${(0.5 - pr) * 3}vh)`;
      c.style.pointerEvents = cop > 0.5 ? 'auto' : 'none';
    }

    const cur = SEGMENTS[ci];
    const near = clamp(cur.kind === 'dive' ? cur.si
      : (((y - cur.start) / (cur.end - cur.start)) > 0.5 ? cur.si + 1 : cur.si), 0, N - 1);
    if (near !== activeIndex) {
      activeIndex = near;
      dots.forEach((d, k) => d.classList.toggle('is-active', k === near));
      if (navEl) navEl.querySelectorAll('.sw-nav__item').forEach((n, k) => n.classList.toggle('is-active', k === near));
      container.style.setProperty('--sw-accent', SECTIONS[near].accent || '');
    }
    scrollbarFill.style.transform = `scaleX(${clamp(y / (totalW * vh))})`;
    hint.style.opacity = clamp(1 - y / (0.45 * vh));
    if (particles) particles.style.transform = `translate3d(0, ${-y * 0.05}px, 0)`;
    ticking = false;
  }

  function raf() {
    const eps = isMobile() ? 0.02 : 0.008;
    const ease = reduce ? 1 : (smallMQ.matches ? (config.videoEaseMobile ?? 0.18) : 0.18);
    for (let i = 0; i < NSEG; i++) {
      const s = SEGMENTS[i];
      if (!s.hasClip || !s.ready || !s.video) continue;
      if (s.video.seeking) continue;
      if (!s.visible && Math.abs(s.cur - s.target) < 0.002) continue;
      s.cur += (s.target - s.cur) * ease;
      const dur = s.video.duration || 1;
      const t = clamp(s.cur, 0, 0.999) * dur;
      if (Math.abs(s.video.currentTime - t) > eps) { try { s.video.currentTime = t; } catch (e) {} }
    }
    requestAnimationFrame(raf);
  }

  let userReady = false;
  function primeVideo(v) {
    if (!isMobile() || !v) return;
    try { const p = v.play(); if (p && p.then) p.then(() => { try { v.pause(); } catch (e) {} }).catch(() => {}); }
    catch (e) {}
  }
  function onFirstGesture() {
    if (userReady) return;
    userReady = true;
    SEGMENTS.forEach(s => primeVideo(s.video));
  }
  window.addEventListener('pointerdown', onFirstGesture, { once: true, passive: true });
  window.addEventListener('touchstart', onFirstGesture, { once: true, passive: true });

  seedParticles(particles, reduce || coarse);
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(read); } }, { passive: true });
  function onResize() {
    if (coarse && window.innerWidth === laidOutW) return;
    layout();
  }
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', layout);
  window.addEventListener('load', layout);
  layout();
  requestAnimationFrame(raf);

  return { jumpTo };

  function el(tag, cls) { const n = document.createElement(tag); if (cls) n.className = cls; return n; }
  function pad(n) { return String(n).padStart(2, '0'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function ctaBtns(cta) {
    let h = '';
    if (cta.primary) {
      const jump = cta.primary.jump != null ? ` data-sw-jump="${cta.primary.jump}"` : '';
      const target = cta.primary.external ? ' target="_blank" rel="noopener"' : '';
      h += `<a class="sw-btn sw-btn--primary" href="${esc(cta.primary.href || '#')}"${jump}${target}>${esc(cta.primary.label)}</a>`;
    }
    if (cta.secondary) {
      const jump = cta.secondary.jump != null ? ` data-sw-jump="${cta.secondary.jump}"` : '';
      const target = cta.secondary.external ? ' target="_blank" rel="noopener"' : '';
      h += `<a class="sw-btn sw-btn--ghost" href="${esc(cta.secondary.href || '#')}"${jump}${target}>${esc(cta.secondary.label)}</a>`;
    }
    if (cta.mobileShortcut) {
      h += `<a class="sw-btn sw-btn--mobile-shortcut" href="${esc(cta.mobileShortcut.href)}">${esc(cta.mobileShortcut.label)}</a>`;
    }
    return h;
  }
}

function seedParticles(host, reduce) {
  if (!host || reduce) return;
  const kinds = ['dot', 'dot', 'ring'];
  const seeds = [7, 23, 41, 58, 71, 88, 12, 34, 52, 66, 83, 95, 18, 29, 47, 63, 77, 91, 5, 38, 55, 69, 82, 97];
  for (let k = 0; k < 20; k++) {
    const s = document.createElement('span');
    s.className = 'sw-pt sw-pt--' + kinds[k % kinds.length];
    s.style.left = seeds[k % seeds.length] + 'vw';
    s.style.top = ((seeds[(k * 3) % seeds.length] * 1.3) % 100) + 'vh';
    s.style.setProperty('--sw-sc', (0.5 + ((seeds[(k * 5) % seeds.length] % 60) / 60) * 1.1).toFixed(2));
    const dur = 14 + (seeds[(k * 7) % seeds.length] % 22);
    s.style.animationDuration = dur + 's';
    s.style.animationDelay = (-(seeds[(k * 2) % seeds.length] % dur)) + 's';
    host.appendChild(s);
  }
}

function injectCSS() {
  if (document.getElementById('sw-css')) return;
  const css = `
  .sw-root{--sw-bg:#10101b;--sw-ink:#f6f4ed;--sw-ink-soft:#c8c4d2;--sw-accent:#d9ef9b;
    --sw-font-display:Geist,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
    --sw-font-body:Geist,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
    color:var(--sw-ink);font-family:var(--sw-font-body);}
  .sw-contained{position:relative;width:100%;}
  .sw-sticky{position:sticky;top:0;height:100vh;width:100%;overflow:hidden;z-index:2;}
  .sw-sky{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:var(--sw-bg);}
  .sw-root:not(.sw-contained) .sw-sky,.sw-root:not(.sw-contained) .sw-stage,.sw-root:not(.sw-contained) .sw-copylayer,.sw-root:not(.sw-contained) .sw-route,.sw-root:not(.sw-contained) .sw-hint,.sw-root:not(.sw-contained) .sw-scrollbar{position:fixed;}
  .sw-sky__grad{position:absolute;inset:-10%;background:linear-gradient(178deg,color-mix(in srgb,var(--sw-accent) 10%,var(--sw-bg)) 0%,var(--sw-bg) 55%,color-mix(in srgb,var(--sw-accent) 5%,var(--sw-bg)) 100%);}
  .sw-sky__glow{position:absolute;inset:0;background:radial-gradient(60% 42% at 74% 16%,color-mix(in srgb,var(--sw-accent) 18%,transparent),transparent 70%),radial-gradient(46% 34% at 50% 50%,rgba(255,255,255,.04),transparent 70%);}
  .sw-particles{position:absolute;inset:-6% -2%;will-change:transform;}
  .sw-pt{position:absolute;width:13px;height:13px;transform:scale(var(--sw-sc,1));opacity:0;animation:sw-drift linear infinite;}
  .sw-pt::before{content:"";position:absolute;inset:0;border-radius:50%;}
  .sw-pt--dot::before{background:radial-gradient(circle at 34% 30%,color-mix(in srgb,var(--sw-accent) 60%,#000),#000 82%);}
  .sw-pt--ring::before{background:transparent;border:2px solid color-mix(in srgb,var(--sw-accent) 55%,transparent);}
  @keyframes sw-drift{0%{opacity:0;transform:scale(var(--sw-sc)) translate(0,12vh) rotate(0)}12%{opacity:.5}88%{opacity:.45}100%{opacity:0;transform:scale(var(--sw-sc)) translate(4vw,-22vh) rotate(210deg)}}
  .sw-scrollbar{position:absolute;top:0;left:0;right:0;height:3px;z-index:60;background:color-mix(in srgb,var(--sw-accent) 14%,transparent);}
  .sw-scrollbar span{display:block;height:100%;width:100%;transform-origin:0 50%;transform:scaleX(0);background:var(--sw-accent);}
  .sw-topbar{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:clamp(14px,2.4vw,26px) clamp(18px,5vw,64px);}
  .sw-stage{position:absolute;inset:0;z-index:10;pointer-events:none;}
  .sw-scene{position:absolute;inset:0;opacity:0;overflow:hidden;will-change:opacity;}
  .sw-scene__video,.sw-scene__still{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 42%;filter:brightness(.82) contrast(1.04);}
  .sw-scene__still{will-change:transform;} .sw-scene.has-clip .sw-scene__still{opacity:0;} .sw-scene__video{z-index:1;}
  .sw-copylayer{position:absolute;inset:0;z-index:20;pointer-events:none;}
  .sw-copylayer::before{content:"";position:absolute;inset:0;width:min(62vw,840px);background:linear-gradient(90deg,rgba(16,16,27,.94) 0%,rgba(16,16,27,.78) 42%,rgba(16,16,27,.32) 70%,transparent 100%);}
  .sw-copy{position:absolute;left:clamp(24px,5.15vw,100px);right:clamp(54px,6vw,110px);top:50%;transform:translateY(-50%);opacity:0;will-change:opacity,transform;display:flex;align-items:center;justify-content:space-between;gap:clamp(24px,4vw,64px);}
  .sw-copy__text{width:min(42vw,470px);}
  .sw-copy__num{font-family:ui-monospace,Menlo,monospace;font-size:.74rem;letter-spacing:.12em;color:var(--sw-ink-soft);}
  .sw-copy__eyebrow{display:block;margin-top:14px;font-family:var(--sw-font-display);font-weight:700;font-size:.78rem;letter-spacing:.15em;text-transform:uppercase;color:var(--sw-accent);}
  .sw-copy__title{font-family:var(--sw-font-display);font-weight:600;color:var(--sw-ink);font-size:clamp(2.1rem,4.4vw,3.6rem);line-height:1.03;margin:10px 0 0;letter-spacing:-.03em;text-shadow:0 2px 20px rgba(16,16,27,.7);}
  .sw-copy__body{margin-top:16px;font-size:clamp(1rem,1.2vw,1.12rem);line-height:1.55;color:var(--sw-ink-soft);max-width:40ch;}
  .sw-copy__tags{list-style:none;display:flex;flex-wrap:wrap;gap:8px;margin:22px 0 0;padding:0;}
  .sw-copy__tags li{font-size:.8rem;font-weight:600;color:var(--sw-ink);padding:7px 14px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);}
  .sw-copy__cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px;pointer-events:auto;}
  .sw-btn{text-decoration:none;font-weight:600;font-size:.94rem;padding:12px 22px;border-radius:999px;transition:transform .2s,background .2s;display:inline-flex;align-items:center;gap:6px;}
  .sw-btn--primary{color:#10101b;background:#f6f4ed;} .sw-btn--primary:hover{transform:translateY(-2px);background:var(--sw-accent);}
  .sw-btn--ghost{color:var(--sw-ink);border:1.5px solid rgba(255,255,255,.28);background:rgba(16,16,27,.45);} .sw-btn--ghost:hover{transform:translateY(-2px);}
  .sw-mockup{margin:0;width:min(40vw,500px);border-radius:14px;overflow:hidden;background:rgba(16,16,27,.78);border:1px solid rgba(255,255,255,.16);box-shadow:0 28px 60px rgba(0,0,0,.48);backdrop-filter:blur(10px);}
  .sw-mockup__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);}
  .sw-mockup__bar i{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.22);display:block;}
  .sw-mockup__bar span{margin-left:auto;font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--sw-accent);font-weight:600;}
  .sw-mockup img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;}
  .sw-mockup figcaption{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:12px 16px;font-size:.84rem;}
  .sw-mockup figcaption strong{color:var(--sw-ink);font-weight:600;}
  .sw-mockup figcaption span{color:var(--sw-ink-soft);font-size:.78rem;}
  .sw-route{position:absolute;right:clamp(10px,2vw,26px);top:50%;z-index:40;transform:translateY(-50%);display:flex;flex-direction:column;gap:20px;padding:18px 8px;}
  .sw-route::before{content:"";position:absolute;left:50%;top:22px;bottom:22px;width:2px;transform:translateX(-50%);background:var(--sw-accent);opacity:.28;}
  .sw-route__dot{position:relative;border:0;background:transparent;cursor:pointer;width:14px;height:14px;display:grid;place-items:center;}
  .sw-route__dot::before{content:"";position:absolute;inset:-14px;}
  .sw-route__dot i{width:9px;height:9px;border-radius:50%;background:color-mix(in srgb,var(--sw-accent) 40%,transparent);transition:transform .3s,background .3s,box-shadow .3s;}
  .sw-route__dot:hover i{transform:scale(1.25);background:var(--sw-accent);}
  .sw-route__dot.is-active i{background:var(--sw-accent);transform:scale(1.4);box-shadow:0 0 0 5px color-mix(in srgb,var(--sw-accent) 22%,transparent);}
  .sw-route__label{position:absolute;right:24px;top:50%;transform:translateY(-50%) translateX(6px);white-space:nowrap;font-size:.78rem;font-weight:600;color:var(--sw-ink);background:rgba(16,16,27,.86);backdrop-filter:blur(6px);padding:5px 11px;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;border:1px solid rgba(255,255,255,.16);}
  .sw-route__dot:hover .sw-route__label,.sw-route__dot.is-active .sw-route__label{opacity:1;transform:translateY(-50%) translateX(0);}
  .sw-hint{position:absolute;left:50%;bottom:24px;z-index:30;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:8px;font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:var(--sw-ink-soft);transition:opacity .3s;white-space:nowrap;}
  .sw-hint i{width:22px;height:34px;border-radius:12px;border:2px solid rgba(255,255,255,.28);position:relative;}
  .sw-hint i::after{content:"";position:absolute;left:50%;top:7px;width:4px;height:7px;border-radius:2px;background:var(--sw-accent);transform:translateX(-50%);animation:sw-wheel 1.7s ease-in-out infinite;}
  @keyframes sw-wheel{0%{opacity:0;top:6px}40%{opacity:1}100%{opacity:0;top:17px}}
  .sw-track{position:relative;z-index:1;width:100%;pointer-events:none;}
  @media (max-width:860px){
    .sw-copylayer::before{width:100%;height:68%;top:auto;bottom:0;background:linear-gradient(0deg,rgba(16,16,27,.96) 14%,rgba(16,16,27,.76) 54%,transparent 100%);}
    .sw-copy{left:clamp(18px,5vw,32px);right:clamp(34px,6vw,48px);top:auto;bottom:calc(clamp(48px,9dvh,84px) + env(safe-area-inset-bottom));transform:none;flex-direction:column-reverse;align-items:stretch;gap:14px;}
    .sw-copy__text{width:100%;}
    .sw-copy__title{font-size:clamp(1.75rem,7vw,2.4rem);}
    .sw-copy__body{max-width:none;font-size:clamp(.95rem,3.6vw,1.05rem);margin-top:10px;}
    .sw-copy__tags{margin-top:14px;}
    .sw-mockup{width:100%;max-width:340px;}
    .sw-mockup figcaption{display:none;}
    .sw-hint{bottom:calc(16px + env(safe-area-inset-bottom));}
    .sw-route{gap:14px;right:4px;} .sw-route__label{display:none;}
  }
  @media (prefers-reduced-motion:reduce){ .sw-hint i::after{animation:none;} .sw-pt{display:none;} }
  `;
  const style = document.createElement('style'); style.id = 'sw-css';
  style.textContent = '@layer sw {\n' + css + '\n}';
  document.head.appendChild(style);
}

if (typeof module !== 'undefined' && module.exports) module.exports = { mountScrollWorld };
if (typeof window !== 'undefined') window.mountScrollWorld = mountScrollWorld;
