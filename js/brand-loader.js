/* LEXIQUE mascot branding — no page-transition or entrance overlays */
(function () {
  if (window.__lexiqueBrandLoaderReady) return;
  window.__lexiqueBrandLoaderReady = true;

  const mascot = new URL('assets/mascot-default.webp', document.baseURI).href;

  // Keep the mascot in the header, but prioritize it as a visible first-screen asset.
  const header = document.querySelector('.site-header');
  if (header) {
    const heading = header.querySelector('h1');
    if (!header.querySelector('.lx-brand-dog')) {
      const logo = document.createElement('img');
      logo.className = 'lx-brand-dog';
      logo.src = mascot;
      logo.alt = '';
      logo.setAttribute('aria-hidden', 'true');
      logo.decoding = 'async';
      logo.loading = 'eager';
      logo.fetchPriority = 'high';
      if (heading) {
        heading.insertBefore(logo, heading.firstChild);
        heading.classList.add('lx-brand-wordmark');
      } else {
        header.insertBefore(logo, header.firstChild);
      }
    }
  }

  // Keep the existing paw feedback on clicks; it is independent of page navigation.
  document.addEventListener('click', function (event) {
    const target = event.target.closest &&
      event.target.closest('button, a[href], [role="button"], .primary-button, .secondary-button, .study-primary-button, input[type="submit"]');
    if (!target || target.disabled || target.getAttribute('aria-disabled') === 'true') return;
    const paw = document.createElement('span');
    paw.className = 'lx-click-paw';
    paw.textContent = '🐾';
    paw.setAttribute('aria-hidden', 'true');
    paw.style.left = event.clientX + 'px';
    paw.style.top = event.clientY + 'px';
    document.body.appendChild(paw);
    window.setTimeout(function () { paw.remove(); }, 720);
  }, true);

  // Shared floating mascot: hover-to-greet, touch-to-toggle, reliable pointer dragging.
  const pagePath = window.location.pathname.toLowerCase();
  const greetings = [
    { match: '/index.html', image: 'assets/mascot-happy.webp', message: 'Bonjour ! Let’s learn French.' },
    { match: '/library.html', image: 'assets/mascot-thinking.webp', message: 'Let’s explore your words.' },
    { match: '/study.html', image: 'assets/mascot-studying.webp', message: 'Ready for today’s practice?' },
    { match: '/import.html', image: 'assets/mascot-thinking.webp', message: 'Let’s add some new words.' },
    { match: '/statistics.html', image: 'assets/mascot-happy.webp', message: 'Every word counts. Look how far you’ve come!' },
    { match: '/settings.html', image: 'assets/mascot-resting.webp', message: 'Make your learning space yours.' },
    { match: '/exam-collections.html', image: 'assets/mascot-thinking.webp', message: 'Choose your next challenge.' },
    { match: '/reading.html', image: 'assets/mascot-studying.webp', message: 'Let’s read and learn something new.' }
  ];
  const config = greetings.find(item => pagePath.endsWith(item.match)) ||
    { image: 'assets/mascot-happy.webp', message: 'Bonjour ! Let’s learn French.' };

  if (!document.querySelector('.lx-floating-mascot')) {
    const dock = document.createElement('div');
    dock.className = 'lx-floating-mascot';
    const toggle = document.createElement('button');
    toggle.className = 'lx-floating-mascot-button';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', 'Mascot greeting');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'lx-mascot-greeting');
    toggle.setAttribute('title', 'Drag to move');

    const dog = document.createElement('img');
    dog.src = new URL(config.image, document.baseURI).href;
    dog.alt = '';
    dog.decoding = 'async';
    dog.loading = 'eager';
    toggle.appendChild(dog);

    const bubble = document.createElement('div');
    bubble.className = 'lx-floating-greeting';
    bubble.id = 'lx-mascot-greeting';
    bubble.hidden = true;
    bubble.setAttribute('role', 'status');
    bubble.textContent = config.message + ' 🐾';

    function setGreetingOpen(open) {
      bubble.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      dock.classList.toggle('is-open', open);
    }

    const positionKey = 'lexique-mascot-position';
    function clampPosition(left, top) {
      const size = toggle.getBoundingClientRect();
      return {
        left: Math.min(Math.max(8, left), Math.max(8, window.innerWidth - size.width - 8)),
        top: Math.min(Math.max(8, top), Math.max(8, window.innerHeight - size.height - 8))
      };
    }
    function place(left, top, save) {
      const p = clampPosition(left, top);
      dock.style.left = p.left + 'px';
      dock.style.top = p.top + 'px';
      dock.style.right = 'auto';
      dock.style.bottom = 'auto';
      if (save) {
        try { localStorage.setItem(positionKey, JSON.stringify(p)); } catch (_) {}
      }
    }

    dock.appendChild(bubble);
    dock.appendChild(toggle);
    document.body.appendChild(dock);

    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(positionKey) || 'null'); } catch (_) {}
    if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) {
      place(saved.left, saved.top, false);
    } else {
      const size = toggle.getBoundingClientRect();
      place(14, window.innerHeight - size.height - 14, false);
    }

    const drag = { pointerId: null, startX: 0, startY: 0, left: 0, top: 0, moved: false, suppressClick: false };
    toggle.addEventListener('pointerdown', function (event) {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      const rect = toggle.getBoundingClientRect();
      drag.pointerId = event.pointerId;
      drag.startX = event.clientX;
      drag.startY = event.clientY;
      drag.left = rect.left;
      drag.top = rect.top;
      drag.moved = false;
      try { toggle.setPointerCapture(event.pointerId); } catch (_) {}
    });
    toggle.addEventListener('pointermove', function (event) {
      if (drag.pointerId !== event.pointerId) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (!drag.moved && Math.hypot(dx, dy) < 7) return;
      drag.moved = true;
      setGreetingOpen(false);
      place(drag.left + dx, drag.top + dy, false);
    });
    function finishPointer(event) {
      if (drag.pointerId !== event.pointerId) return;
      if (drag.moved) {
        const rect = toggle.getBoundingClientRect();
        place(rect.left, rect.top, true);
        drag.suppressClick = true;
        // Clear after the browser's synthesized click has had a chance to fire.
        window.setTimeout(function () { drag.suppressClick = false; }, 0);
      }
      drag.pointerId = null;
    }
    toggle.addEventListener('pointerup', finishPointer);
    toggle.addEventListener('pointercancel', finishPointer);

    // Desktop: hover opens and leaving the whole dock closes the greeting.
    dock.addEventListener('pointerenter', function (event) {
      if (event.pointerType === 'mouse') setGreetingOpen(true);
    });
    dock.addEventListener('pointerleave', function (event) {
      if (event.pointerType === 'mouse' && !drag.pointerId) setGreetingOpen(false);
    });

    // Touch devices have no hover, so tap toggles the greeting.
    toggle.addEventListener('click', function (event) {
      if (drag.suppressClick) {
        event.preventDefault();
        event.stopPropagation();
        drag.suppressClick = false;
        return;
      }
      if (event.detail === 0 || (window.matchMedia && window.matchMedia('(hover: none)').matches)) {
        setGreetingOpen(bubble.hidden);
      }
    });
    window.addEventListener('resize', function () {
      const rect = toggle.getBoundingClientRect();
      place(rect.left, rect.top, true);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setGreetingOpen(false);
    });
    document.addEventListener('click', function (event) {
      if (!dock.contains(event.target)) setGreetingOpen(false);
    });
  }
})();
