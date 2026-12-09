    const initGuxApp = () => {
      const world = typeof mountScrollWorld === 'function' && mountScrollWorld(document.getElementById('world'), {
        contained: true,
        disableClips: true,
        topbar: false,
        hint: 'desliza para ver el portafolio',
        diveScroll: 1.25,
        crossfade: 0.18,
        videoEaseMobile: 0.32,
        sections: [
          {
            id: 'estudio',
            label: 'Estudio',
            still: '/assets/ambar.webp',
            stillMobile: '/assets/ambar-movil.webp',
            clip: '/assets/ambar.mp4',
            accent: '#d9ef9b',
            scroll: 1.35,
            scrollMobile: 0.85,
            linger: 0.4,
            eyebrow: 'Diseño y desarrollo web · Chile',
            title: 'Diseñamos sitios web a medida.',
            body: 'Páginas rápidas, diseño editorial y asistentes comerciales 24/7 para empresas, marcas y campañas.',
            cta: {
              primary: {
                label: 'Cotizar por WhatsApp ↗',
                href: 'https://wa.me/56961624983?text=Hola%2C%20quiero%20cotizar%20un%20sitio%20web%20con%20GUX%20Studio',
                external: true
              },
              secondary: {
                label: 'Explorar portafolio ↓',
                href: '#proyectos',
                jump: 1
              },
              mobileShortcut: {
                label: 'Ir a servicios',
                href: '#servicios'
              }
            }
          },
          {
            id: 'linea-estudio',
            label: '01 · Línea Estudio',
            still: '/assets/estudio.webp',
            clip: '/assets/papel.mp4',
            accent: '#e3c38d',
            scroll: 1.25,
            scrollMobile: 0.75,
            linger: 0.45,
            eyebrow: 'Concepto de diseño · 01 / 03 · Arquitectura',
            title: 'Línea Estudio.',
            body: 'La forma de habitar. Composición editorial que da protagonismo a sus obras y deja a mano el próximo paso.',
            tags: ['Arquitectura interior', 'Portafolio editorial', 'Desktop + Móvil'],
            mockup: {
              img: '/assets/estudio.webp',
              badge: 'Portafolio · Sitio web',
              title: 'Línea Estudio',
              meta: 'Estudio de arquitectura'
            }
          },
          {
            id: 'sala-ritmo',
            label: '02 · Sala Ritmo',
            still: '/assets/ritmo.webp',
            clip: '/assets/cobalto.mp4',
            accent: '#7aa7ff',
            scroll: 1.25,
            scrollMobile: 0.75,
            linger: 0.45,
            eyebrow: 'Concepto de diseño · 02 / 03 · Música en vivo',
            title: 'Sala Ritmo.',
            body: 'Suena la noche. Fotografía y tipografía recrean el ambiente de la sala con la programación como acción principal.',
            tags: ['Música en vivo', 'Landing de campaña', 'Agenda interactiva'],
            mockup: {
              img: '/assets/ritmo.webp',
              badge: 'Portafolio · Landing page',
              title: 'Sala Ritmo',
              meta: 'Sala de música en vivo'
            }
          },
          {
            id: 'refugio-austral',
            label: '03 · Refugio Austral',
            still: '/assets/austral.webp',
            clip: '/assets/ambar.mp4',
            accent: '#88c9a1',
            scroll: 1.25,
            scrollMobile: 0.75,
            linger: 0.45,
            eyebrow: 'Concepto de diseño · 03 / 03 · Turismo',
            title: 'Refugio Austral.',
            body: 'A orillas del bosque. El paisaje presenta la experiencia en el sur de Chile con consulta de disponibilidad inmediata.',
            tags: ['Sur de Chile', 'Reservas directas', 'Carga rápida'],
            mockup: {
              img: '/assets/austral.webp',
              badge: 'Portafolio · Sitio turístico',
              title: 'Refugio Austral',
              meta: 'Alojamiento en el sur'
            }
          }
        ],
        connectors: []
      });

      if (world) document.getElementById('portfolio-fallback').hidden = true;

      ['nav-proyectos', 'nav-proyectos-m', 'footer-proyectos'].forEach(id => {
        const link = document.getElementById(id);
        if (link && world) {
          link.addEventListener('click', e => {
            e.preventDefault();
            if (location.hash === '#proyectos') world.jumpTo(1);
            else location.hash = 'proyectos';
          });
        }
      });

      const handleProyectosHash = () => {
        if (window.location.hash === '#proyectos' && world) {
          world.jumpTo(1);
        }
      };
      window.addEventListener('load', () => requestAnimationFrame(handleProyectosHash), { once: true });
      window.addEventListener('hashchange', handleProyectosHash);

      // Chat en vivo integrado (Fase 4 conectado al Worker gux-asistente)
      const CHAT_API = 'https://gux-asistente.gu-urbina.workers.dev/api/chat';
      const fab = document.getElementById('gux-chat-fab');
      const drawer = document.getElementById('gux-chat-drawer');
      const closeBtn = document.getElementById('gux-chat-close');
      const msgsBox = document.getElementById('gux-chat-msgs');
      const chipsBox = document.getElementById('gux-chat-chips');
      const chatForm = document.getElementById('gux-chat-form');
      const chatInput = document.getElementById('gux-chat-input');
      const chatSend = document.getElementById('gux-chat-send');

      const footerLinks = document.querySelectorAll('.site-footer a');
      const desktopChat = window.matchMedia('(min-width: 1024px)');

      function positionChatButton() {
        if (!desktopChat.matches || fab.hidden) return;

        const button = fab.getBoundingClientRect();
        const defaultBottom = window.innerHeight - parseFloat(getComputedStyle(fab).bottom);
        const defaultTop = defaultBottom - fab.offsetHeight;
        const gap = 12;
        const nearbyLinks = Array.from(footerLinks, link => link.getBoundingClientRect())
          .filter(link => button.left < link.right && button.right > link.left)
          .sort((a, b) => b.top - a.top);
        let lift = 0;
        for (const link of nearbyLinks) {
          if (link.bottom > defaultTop - lift - gap && link.top < defaultBottom - lift + gap) {
            lift = Math.ceil(defaultBottom + gap - link.top);
          }
        }
        const offset = lift ? `${lift}px` : '';

        if (fab.style.getPropertyValue('--footer-lift') !== offset) {
          fab.style.setProperty('--footer-lift', offset);
        }
      }

      if (fab && footerLinks.length) {
        window.addEventListener('scroll', positionChatButton, { passive: true });
        window.addEventListener('resize', positionChatButton);
        desktopChat.addEventListener('change', positionChatButton);
        document.fonts.ready.then(positionChatButton);
        positionChatButton();
      }

      let webSessionId = sessionStorage.getItem('gux_web_sid');
      if (!webSessionId) {
        webSessionId = 'web-' + Math.random().toString(36).slice(2, 10);
        sessionStorage.setItem('gux_web_sid', webSessionId);
      }
      let chatBooted = false;

      function appendChatBubble(role, text) {
        const div = document.createElement('div');
        div.className = `gux-msg ${role === 'user' ? 'is-user' : 'is-bot'}`;
        div.textContent = text;
        msgsBox.appendChild(div);
        msgsBox.scrollTop = msgsBox.scrollHeight;
      }

      const chatScroll = drawer.querySelector('.gux-chat-scroll');
      const chatWhatsApp = drawer.querySelector('.gux-drawer-wa');
      const pageBehindChat = document.querySelectorAll('body > .skip, body > .site-head, body > main, body > footer');

      function syncMobileChat() {
        const mobileOpen = !desktopChat.matches && !drawer.hidden;
        pageBehindChat.forEach(element => { element.inert = mobileOpen; });
        if (!mobileOpen) {
          chatForm.appendChild(chatWhatsApp);
          drawer.removeAttribute('data-compact');
          return;
        }

        const viewport = window.visualViewport;
        const visibleHeight = viewport?.height ?? window.innerHeight;
        const keyboardInset = viewport ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) : 0;
        const compact = visibleHeight <= 320;
        drawer.style.setProperty('--chat-viewport-height', Math.floor(visibleHeight) + 'px');
        drawer.style.setProperty('--chat-keyboard-inset', Math.ceil(keyboardInset) + 'px');
        drawer.toggleAttribute('data-compact', compact);
        const whatsAppContainer = compact ? chatScroll : chatForm;
        if (chatWhatsApp.parentElement !== whatsAppContainer) whatsAppContainer.appendChild(chatWhatsApp);
      }

      window.visualViewport?.addEventListener('resize', () => { if (!drawer.hidden) syncMobileChat(); });
      window.visualViewport?.addEventListener('scroll', () => { if (!drawer.hidden) syncMobileChat(); });
      window.addEventListener('resize', () => { if (!drawer.hidden) syncMobileChat(); });

      let lastChatTrigger = null;
      function openChatDrawer(e) {
        lastChatTrigger = e?.currentTarget || document.activeElement;
        drawer.hidden = false;
        fab.hidden = true;
        if (!chatBooted) {
          chatBooted = true;
          appendChatBubble('bot', '¡Hola! Soy el asistente de GUX Studio. Cuéntame qué negocio tienes y qué sitio o automatización te gustaría cotizar.');
        }
        syncMobileChat();
        if (desktopChat.matches) chatInput.focus();
        else closeBtn.focus({ preventScroll: true });
      }

      function closeChatDrawer() {
        drawer.hidden = true;
        fab.hidden = false;
        syncMobileChat();
        if (footerLinks.length) positionChatButton();
        if (lastChatTrigger && typeof lastChatTrigger.focus === 'function') {
          lastChatTrigger.focus();
        } else {
          fab?.focus();
        }
      }

      const privacy = document.getElementById('privacidad');
      const openPrivacyFromHash = () => {
        if (location.hash === '#privacidad') privacy.open = true;
      };
      window.addEventListener('hashchange', openPrivacyFromHash);
      openPrivacyFromHash();
      document.querySelectorAll('a[href="#privacidad"]').forEach(link => {
        link.addEventListener('click', () => {
          if (!drawer.hidden) closeChatDrawer();
          privacy.open = true;
        });
      });

      fab?.addEventListener('click', openChatDrawer);
      closeBtn?.addEventListener('click', closeChatDrawer);
      document.querySelectorAll('[data-open-chat]').forEach(btn => btn.addEventListener('click', openChatDrawer));
      document.addEventListener('keydown', e => {
        if (drawer.hidden) return;
        if (e.key === 'Escape') {
          closeChatDrawer();
          return;
        }
        if (e.key !== 'Tab' || desktopChat.matches) return;

        const controls = [...drawer.querySelectorAll('button, input, a[href]')].filter(control =>
          !control.disabled && control.getClientRects().length
        );
        const first = controls[0];
        const last = controls.at(-1);
        const active = document.activeElement;
        if (!drawer.contains(active) || (e.shiftKey ? active === first : active === last)) {
          e.preventDefault();
          (e.shiftKey ? last : first)?.focus();
        }
      });

      async function sendWebChat(text) {
        const clean = text.trim();
        if (!clean) return;
        chipsBox.hidden = true;
        appendChatBubble('user', clean);
        chatInput.value = '';
        chatSend.disabled = true;

        const typing = document.createElement('div');
        typing.className = 'gux-msg is-bot is-typing';
        typing.innerHTML = '<b></b><b></b><b></b>';
        msgsBox.appendChild(typing);
        msgsBox.scrollTop = msgsBox.scrollHeight;

        try {
          const res = await fetch(CHAT_API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionId: webSessionId, message: clean })
          });
          const data = await res.json();
          typing.remove();
          appendChatBubble('bot', data.reply || 'Gracias por escribir. Si quieres avanzar directo, escríbenos por WhatsApp al +56 9 6162 4983.');
        } catch {
          typing.remove();
          appendChatBubble('bot', 'Hubo un problema de conexión. Puedes escribirnos directo por WhatsApp al +56 9 6162 4983.');
        } finally {
          chatSend.disabled = false;
          if (!drawer.hidden) {
            if (desktopChat.matches) chatInput.focus();
            else if (!drawer.contains(document.activeElement)) closeBtn.focus({ preventScroll: true });
          }
        }
      }

      chipsBox?.querySelectorAll('.gux-chip').forEach(chip => {
        chip.addEventListener('click', () => sendWebChat(chip.dataset.prompt || chip.textContent));
      });
      chatForm?.addEventListener('submit', e => {
        e.preventDefault();
        sendWebChat(chatInput.value);
      });

      // Pestañas interactivas de Planes y Paquetes (#precios)
      const planDetails = [...document.querySelectorAll('.pricing-card')].map(card => {
        const features = card.querySelector('.pricing-features');
        const action = card.querySelector('.pricing-cta');
        const details = document.createElement('details');
        const summary = document.createElement('summary');
        details.className = 'pricing-details';
        summary.textContent = 'Ver todo lo incluido';
        details.append(summary);
        return { features, action, details };
      });

      function syncPlanDetails() {
        planDetails.forEach(({ features, action, details }) => {
          if (!desktopChat.matches && !details.isConnected) {
            action.after(details);
            details.append(features);
          } else if (desktopChat.matches && details.isConnected) {
            action.before(features);
            details.remove();
          }
        });
      }

      desktopChat.addEventListener('change', syncPlanDetails);
      syncPlanDetails();

      const pTabWeb = document.getElementById('ptab-web');
      const pTabIa = document.getElementById('ptab-ia');
      const pPanelWeb = document.getElementById('ppanel-web');
      const pPanelIa = document.getElementById('ppanel-ia');

      if (pTabWeb && pTabIa && pPanelWeb && pPanelIa) {
        const switchPricingTab = (isIa) => {
          pTabWeb.setAttribute('aria-selected', isIa ? 'false' : 'true');
          pTabWeb.tabIndex = isIa ? -1 : 0;
          pTabIa.setAttribute('aria-selected', isIa ? 'true' : 'false');
          pTabIa.tabIndex = isIa ? 0 : -1;
          pPanelWeb.hidden = isIa;
          pPanelIa.hidden = !isIa;
        };

        pTabWeb.addEventListener('click', () => switchPricingTab(false));
        pTabIa.addEventListener('click', () => switchPricingTab(true));

        [pTabWeb, pTabIa].forEach((btn, idx, arr) => {
          btn.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault();
              const next = arr[1 - idx];
              next.focus();
              next.click();
            }
          });
        });
      }

      // Barrido sutil la primera vez que se abre Rediseño web · Antes y después
      const panelRediseno = document.getElementById('panel-rediseno');
      const comparison = panelRediseno && panelRediseno.querySelector('.comparison');
      const slider = panelRediseno && panelRediseno.querySelector('.comparison-control input');
      if (panelRediseno && comparison && slider && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        let swept = false;
        let sweepRaf = null;
        const stopDemo = () => {
          comparison.classList.add('is-interacted');
          if (sweepRaf) { cancelAnimationFrame(sweepRaf); sweepRaf = null; }
        };
        comparison.addEventListener('pointerdown', stopDemo, { once: true });
        slider.addEventListener('input', stopDemo, { once: true });

        const obs = new MutationObserver(() => {
          if (swept || panelRediseno.hidden) return;
          swept = true;
          obs.disconnect();
          const t0 = performance.now();
          const dur = 1150;
          function step(now) {
            if (comparison.classList.contains('is-interacted')) return;
            const p = Math.min(1, (now - t0) / dur);
            const val = Math.round(50 + Math.sin(p * Math.PI * 2) * 14 * (1 - p * 0.35));
            comparison.style.setProperty('--split', val + '%');
            slider.value = val;
            if (p < 1) sweepRaf = requestAnimationFrame(step);
            else {
              comparison.style.setProperty('--split', '50%');
              slider.value = 50;
            }
          }
          sweepRaf = requestAnimationFrame(step);
        });
        obs.observe(panelRediseno, { attributes: true, attributeFilter: ['hidden'] });
      }

      // Animación de entrada al hacer scroll para Nosotros y Planes
      const aboutPillars = document.querySelector('.about-pillars');
      const pricingSection = document.getElementById('precios');
      const pricingGrid = pricingSection?.querySelector('.pricing-grid');
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion || !('IntersectionObserver' in window)) {
        aboutPillars?.classList.add('is-inview');
        pricingSection?.classList.add('is-inview');
      } else {
        const revealObs = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const target = entry.target === pricingGrid ? pricingSection : entry.target;
            target?.classList.add('is-inview');
            observer.unobserve(entry.target);
          });
        }, { threshold: 0.01, rootMargin: '0px 0px 120px 0px' });
        if (aboutPillars) revealObs.observe(aboutPillars);
        if (pricingGrid) revealObs.observe(pricingGrid);
      }
    };
    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', initGuxApp, { once: true });
    } else {
      initGuxApp();
    }
