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

  // Page-specific mascot companion. Load eagerly only when it is near the
  // initial viewport; let native lazy-loading defer below-the-fold artwork.
  const pagePath = window.location.pathname.toLowerCase();
  const companionPages = [
    { match: '/library.html', host: '.library-container', image: 'assets/mascot-thinking.webp', alt: 'LEXIQUE mascot thinking', message: 'Let’s explore your words.' },
    { match: '/study.html', host: '.study-container', image: 'assets/mascot-studying.webp', alt: 'LEXIQUE mascot studying', message: 'Ready for today’s practice?' },
    { match: '/import.html', host: '.import-container', image: 'assets/mascot-thinking.webp', alt: 'LEXIQUE mascot preparing vocabulary', message: 'Let’s add some new words.' },
    { match: '/statistics.html', host: '.statistics-main', image: 'assets/mascot-happy.webp', alt: 'LEXIQUE mascot celebrating progress', message: 'Every word counts. Look how far you’ve come!' },
    { match: '/settings.html', host: '.main-content', image: 'assets/mascot-resting.webp', alt: 'LEXIQUE mascot resting', message: 'Make your learning space yours.' },
    { match: '/exam-collections.html', host: '.exam-page', image: 'assets/mascot-thinking.webp', alt: 'LEXIQUE mascot exploring exam collections', message: 'Choose your next challenge.' },
  ];
  const isHomePage = pagePath.endsWith('/index.html') || pagePath.endsWith('/');
  if (isHomePage && !document.querySelector('.lx-floating-mascot')) {
    const dock = document.createElement('div');
    dock.className = 'lx-floating-mascot';

    const toggle = document.createElement('button');
    toggle.className = 'lx-floating-mascot-button';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', 'Open mascot greeting');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'lx-mascot-greeting');

    const dog = document.createElement('img');
    dog.src = new URL('assets/mascot-happy.webp', document.baseURI).href;
    dog.alt = '';
    dog.decoding = 'async';
    dog.loading = 'eager';
    toggle.appendChild(dog);

    const bubble = document.createElement('div');
    bubble.className = 'lx-floating-greeting';
    bubble.id = 'lx-mascot-greeting';
    bubble.hidden = true;
    bubble.setAttribute('role', 'status');
    bubble.textContent = 'Bonjour ! Let’s learn French. 🐾';

    function setGreetingOpen(open) {
      bubble.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close mascot greeting' : 'Open mascot greeting');
      dock.classList.toggle('is-open', open);
    }
    toggle.addEventListener('click', function () {
      setGreetingOpen(bubble.hidden);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setGreetingOpen(false);
    });
    document.addEventListener('click', function (event) {
      if (!dock.contains(event.target)) setGreetingOpen(false);
    });

    dock.appendChild(bubble);
    dock.appendChild(toggle);
    document.body.appendChild(dock);
  }

  const config = companionPages.find(item => pagePath.endsWith(item.match));

  if (config && !document.querySelector('.lx-mascot-companion')) {
    const host = document.querySelector(config.host);
    if (host) {
      const imageUrl = new URL(config.image, document.baseURI).href;
      const companion = document.createElement('aside');
      companion.className = 'lx-mascot-companion';
      companion.setAttribute('aria-label', 'LEXIQUE mascot');

      const art = document.createElement('div');
      art.className = 'lx-companion-art';

      const img = document.createElement('img');
      img.src = imageUrl;
      img.alt = config.alt;
      img.decoding = 'async';

      const spark = document.createElement('span');
      spark.className = 'lx-companion-spark';
      spark.setAttribute('aria-hidden', 'true');
      spark.textContent = '✦';
      art.appendChild(img);
      art.appendChild(spark);

      const bubble = document.createElement('div');
      bubble.className = 'lx-companion-bubble';
      bubble.setAttribute('aria-hidden', 'true');
      const message = document.createElement('span');
      message.textContent = config.message;
      const paw = document.createElement('i');
      paw.textContent = '🐾';
      bubble.appendChild(message);
      bubble.appendChild(paw);

      companion.appendChild(art);
      companion.appendChild(bubble);
      host.insertBefore(companion, host.firstChild);

      // The companion is normally near the top of each page. Keep it eager
      // only if it can contribute to the first viewport; otherwise defer it.
      const rect = companion.getBoundingClientRect();
      const isNearViewport = rect.bottom >= 0 &&
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) + 200;

      img.loading = isNearViewport ? 'eager' : 'lazy';
      if (isNearViewport) {
        img.fetchPriority = 'high';
        const preload = document.createElement('link');
        preload.rel = 'preload';
        preload.as = 'image';
        preload.href = imageUrl;
        preload.fetchPriority = 'high';
        document.head.appendChild(preload);
      } else {
        img.fetchPriority = 'low';
      }
    }
  }
})();
